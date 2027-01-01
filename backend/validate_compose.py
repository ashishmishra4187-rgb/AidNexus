"""Run against disposable Compose services. No third-party Python modules required."""
import concurrent.futures
import json
import os
import secrets
import tempfile
import base64
import shutil
import subprocess
import time
import re
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PROJECT = 'aidcheck' + secrets.token_hex(6)
ENV = {**os.environ, 'ADMIN_MFA_SETUP_CODE': secrets.token_hex(24),
       'ADMIN_MFA_KEY': base64.b64encode(secrets.token_bytes(32)).decode(), 'JWT_SECRET': secrets.token_hex(32), 'DB_PASSWORD': secrets.token_hex(24),
       'ADMIN_EMAIL': 'admin@example.test', 'ADMIN_PASSWORD': 'test-only-admin-password'}
ENV.update(OSM_FILE='./ops/sample.osm', AID_TEST_ROADS='true', GRAFANA_PASSWORD=secrets.token_hex(24))
COMPOSE = ['docker', 'compose', '-p', PROJECT, '-f', 'compose.yaml', '-f', 'compose.roads.yaml',
           '-f', 'compose.validation.yaml']


def dc(*args):
    return subprocess.check_output([*COMPOSE, *args], cwd=ROOT, env=ENV, text=True).strip()


def sql(statement, db='aidnexus'):
    return dc('exec', '-T', 'db', 'psql', '-U', 'aidnexus', '-d', db, '-At', '-v', 'ON_ERROR_STOP=1', '-c', statement)


def request(port, path, token=None, data=None, method=None):
    req = urllib.request.Request('http://127.0.0.1:' + port + path)
    if token:
        req.add_header('Authorization', 'Bearer ' + token)
    if data is not None:
        req.add_header('Content-Type', 'application/json')
        req.data = json.dumps(data).encode()
    if method:
        req.method = method
    with urllib.request.urlopen(req, timeout=10) as response:
        body = response.read()
        return json.loads(body) if body else None


def wait_for(check):
    for _ in range(90):
        try:
            if check():
                return
        except (OSError, subprocess.CalledProcessError):
            pass
        time.sleep(1)
    raise RuntimeError('Service readiness timeout')


def subscribers():
    return dc('exec', '-T', 'redis', 'redis-cli', '--raw', 'pubsub', 'numsub', 'aidnexus.inbox').splitlines()[-1]


def extended(port, admin):
    inbox = dc('port', 'mail', '8025').split(':')[-1]
    target = 'citizen@example.test'
    old = request(port, '/api/auth/login', data={'email':target,'password':'workflow-test-16'})
    request(port, '/api/auth/forgot-password', data={'email':target})
    wait_for(lambda: request(inbox, '/api/v1/messages')['total']>0)
    msg_id = request(inbox,'/api/v1/messages')['messages'][0]['ID']
    message = request(inbox, '/api/v1/message/'+msg_id)['Text']
    reset = re.search(r'[A-Za-z0-9_-]{43}',message).group()
    payload = {'token':reset, 'password':secrets.token_hex(8)}
    request(port,'/api/auth/reset-password',data=payload)
    for path,token,body,expected in [('me',old['token'],None,401),
            ('auth/refresh',None,{'refreshToken':old['refreshToken']},401),
            ('auth/reset-password',None,payload,400)]:
        try:
            request(port,'/api/'+path,token,body)
            raise RuntimeError('Unexpected success on '+path)
        except urllib.error.HTTPError as error:
            if error.code!=expected:
                raise
    citizen=request(port,'/api/auth/login',data={'email':target,'password':payload['password']})['token']
    uid=request(port,'/api/me',citizen)['id']
    request(port,'/api/users/'+uid+'/alerts',admin,{'email':True,'verifiedPhone':'+12025550101'},'PUT')
    task=sql("select request_id from allocations where status='RESERVED' limit 1")
    sql("update allocations set expires_at=current_timestamp where status='RESERVED'")
    wait_for(lambda: sql('select sum(reserved) from stock')=='0')
    request(port,'/api/requests/'+task+'/cancel',citizen,{})
    wait_for(lambda: request(inbox,'/api/v1/messages')['total']>=2)
    wait_for(lambda: int(dc('exec','-T','sms','python','-c',
             "import urllib.request; print(urllib.request.urlopen('http://localhost:8081').read().decode())"))>0)
    wait_for(lambda: sql('select count(*) from outbound')=='0')
    offsets=dc('exec','-T','kafka','/opt/kafka/bin/kafka-get-offsets.sh','--bootstrap-server',
               'kafka:9092','--topic','aidnexus.notifications')
    if not offsets or int(offsets.split(':')[-1])<1:
        raise RuntimeError('No Kafka events')
    if not dc('exec','-T','redis','redis-cli','--scan','--pattern','aid:forecast:*'):
        raise RuntimeError('No cached forecast')
    for _ in range(13):
        try:
            request(port,'/api/auth/forgot-password',data={'email':'absent@example.test'})
        except urllib.error.HTTPError as error:
            if error.code==429:
                break
            raise
    else:
        raise RuntimeError('Missing rate limit')
    print('Reset, revocation, expiry, mail, SMS, Kafka, cache and throttling verified',flush=True)


def validate():
    dc('up', '--no-build', '--pull', 'never', '-d', '--wait', 'db', 'redis','mail','sms','kafka','roads')
    # Start one node first so initial migrations and administrator provisioning finish once.
    ports = []
    for index in ('1', '2'):
        dc('up', '--no-build', '--pull', 'never', '-d', '--scale', 'api=' + index, 'api')
        port = dc('port', '--index', index, 'api', '8080').split(':')[-1]
        wait_for(lambda: request(port, '/actuator/health')['status'] == 'UP')
        ports.append(port)
    wait_for(lambda: subscribers() == '2')
    print('PostGIS', sql('select postgis_lib_version()'), 'Redis subscribers', subscribers(), flush=True)
    ENV.update(AID_VALIDATION_PORT=ports[0], AID_SOCKET_PORT=ports[1])
    with tempfile.TemporaryDirectory() as directory:
        ticket = Path(directory) / 'validation-session'
        subprocess.run([shutil.which('mvn') or str(ROOT / 'mvnw.cmd'), '-B', '-ntp', '-Dtest=ComposeIT', 'test'],
                       check=True, env={**ENV, "VALIDATION_SESSION": str(ticket)}, cwd=ROOT)
        token = ticket.read_text(encoding="utf-8")
    if sql('select count(*) from requests') != '3':
        raise RuntimeError('Expected three requests from workflow')
    dc('exec', '-T', 'db', 'sh', '-ec',
       'pg_dump -U aidnexus -Fc -f /tmp/check.dump aidnexus && createdb -U aidnexus restored && '
       'pg_restore --exit-on-error -U aidnexus -d restored /tmp/check.dump')
    for query in ['select count(*) from requests', 'select sum(reserved) from stock',
                  'select count(*) from audit_events', 'select count(point_geog) from shelters']:
        if sql(query) != sql(query, 'restored'):
            raise RuntimeError('Restored data mismatch for ' + query)
    print('Restore checks passed', flush=True)
    before = request(port, '/api/notifications', token)
    dc('stop', 'redis')
    try:
        if not before or request(port, '/api/notifications', token) != before:
            raise RuntimeError('Inbox unavailable during Redis outage')
    finally:
        dc('start', 'redis')
    wait_for(lambda: subscribers() == '2')
    print('Inbox survived Redis outage and both subscribers reconnected', flush=True)

    def dashboard(_):
        start = time.perf_counter()
        if request(port, '/api/dashboard', token)['confirmedRequests'] != 1:
            raise RuntimeError('Incorrect dashboard')
        return 1000 * (time.perf_counter() - start)

    with concurrent.futures.ThreadPoolExecutor(10) as pool:
        times = sorted(pool.map(dashboard, range(100)))
    print(f'100 dashboard reads, 10 workers, p95 {times[94]:.1f} ms, max {times[-1]:.1f} ms')
    def mixed(index):
        paths = ['/api/dashboard', '/api/shortages', '/api/search/REQUESTS?page=0&size=5',
                 '/api/shelters?lat=28.6&lon=77.2&km=2', '/api/notifications']
        start = time.perf_counter()
        response = request(ports[index % 2], paths[index % len(paths)], token)
        if response is None:
            raise RuntimeError('Unexpected empty read')
        return (time.perf_counter()-start)*1000

    for workers in (20,50,100):
        start = time.perf_counter()
        with concurrent.futures.ThreadPoolExecutor(workers) as pool:
            samples = sorted(pool.map(mixed,range(120)))
        elapsed = time.perf_counter()-start
        print(f'120 mixed reads, {workers} workers, p95 {samples[113]:.1f} ms, {120/elapsed:.1f} req/s')
    extended(port,token)


if __name__ == '__main__':
    print('Disposable project', PROJECT, flush=True)
    try:
        validate()
    except Exception:
        print(dc('logs', '--tail', '10', 'api'))
        raise
    finally:
        dc('down', '--volumes')
