# AidNexus operations and API guide

## Run locally

Open PowerShell in the backend folder. Use the existing private .env file on this
computer. On a new machine set OSM_FILE to the path of a local .osm or .osm.pbf file
in .env before running the script if you want OSRM. Without a map the startup
script skips the road service.

```powershell
.\ops\start.ps1
docker compose -f compose.yaml -f compose.extras.yaml -f compose.roads.yaml ps
docker compose -f compose.yaml -f compose.extras.yaml -f compose.roads.yaml stop
```

The first command builds and starts the stack. The second inspects it and the third
stops it. Omit the roads file if running without a map. The base compose.yaml alone
does not enable the extra services. The validation runner manages its own project.
Do not run the test override against your persistent database.

| Local service | How to connect |
| --- | --- |
| API | http://127.0.0.1:8080/actuator/health and POST /api/auth/login with ADMIN_EMAIL and ADMIN_PASSWORD |
| Grafana | http://127.0.0.1:3000/d/aidnexus with admin and GRAFANA_PASSWORD |
| Prometheus | http://127.0.0.1:9090/targets on the local machine |
| Mailpit | http://127.0.0.1:8025 with local and LOCAL_INBOX_PASSWORD |
| SMS simulator | Internal HTTP receiver. It keeps only a count and discards the payload. |
| Kafka | Internal single broker kafka:9092 and topic aidnexus.notifications |
| Routing | Internal OSRM roads:5000, called by the API |

Keep .env, .mail-auth, .scrape-key and data/backups private. They contain secrets or
sensitive data. The local mail inbox receives **all** test reset messages. Do not expose
it to other users. Login credentials already stored in PostgreSQL do not change when
you edit .env. Update .mail-auth consistently if you rotate the local mailbox password.
Keep Prometheus on loopback. Grafana provisions an operations dashboard with availability,
traffic, mean HTTP time, heap, active SQL connections and server errors.

## Account lifecycle

All paths below start with /api. Login now returns token and refreshToken. Store both
securely and send only the access token in Authorization: Bearer for protected calls.
Older tokens issued before migration V4 cannot be used. Sign in again.

- POST /auth/refresh with {"refreshToken":"..."} consumes the old session and returns
  a new pair. Serialize client refreshes. The JWT lasts 30 minutes. Each new refresh
  token has a seven-day lifetime. Only token digests are stored in SQL.
- POST /auth/logout with the bearer header revokes that session. Reset and role
  promotion revoke all sessions of that user. Reconnect WebSockets after rotation.
- POST /auth/forgot-password with {"email":"you@example.test"} returns 202 even for
  unknown accounts. Read the code in Mailpit locally. POST /auth/reset-password with
  {"token":"...","password":"..."} within 15 minutes. Use at least 10 characters and
  no more than 72 UTF-8 bytes. Recovery mail is sent after commit. Request a new token
  if SMTP delivery fails. Recovery requires a configured mail server.
- Requests have fixed one-minute limits per remote IP. Recovery endpoints each allow
  6, other auth endpoints each allow 45 and ordinary API and socket handshakes share
  600. HTTP 429 includes Retry-After. Redis shares counters. During Redis failure the
  fallback is per JVM. Address shared proxies and gateway limits before deployment.
- Admin PUT /users/{id}/alerts accepts {"email":true,"verifiedPhone":"+12025550101"}.
  Verify contact ownership and consent externally before enabling. Omit the phone
  to disable SMS. DELETE /me/alerts disables future alerts. Already queued messages
  can still be delivered. Emails and SMS contain generic inbox hints only.
- SQL outbound rows record queued alerts and Kafka events. At-least-once publishing
  means duplicates are possible. Consumers should deduplicate by message key. Inspect
  exhausted rows with SELECT kind,count(*) FROM outbound WHERE attempts>=8 GROUP BY kind.
  Review failures before retrying. Live SMS needs an approved gateway accepting JSON
  fields to and message plus Idempotency-Key and optionally a bearer SMS_TOKEN.
  Live email uses Spring Mail SMTP settings, including TLS, and MAIL_FROM.

## Data and dispatch

- GET /search/REQUESTS?urgency=CRITICAL&status=VERIFIED&page=0&size=25
  returns items and total. Zero-based pages, default 25, maximum 100. Collections
  are REQUESTS, DELIVERIES, ALLOCATIONS, STOCK, NOTIFICATIONS and USERS. Filters
  include status, resourceId, warehouseId, urgency, since (ISO timestamp) and text
  where supported. Delivery since refers to request creation. Unsupported filters
  return 400. The original collection routes keep their response shapes.
- New RESERVED and APPROVED holds expire after 30 minutes. Set AID_HOLD_MINUTES
  to tune this. The job checks every 30 seconds in groups of 100. Splitting preserves
  the deadline. Provider acceptance clears it. Pre-migration holds with no expiry
  need manual review. Expiry releases stock and sends notifications.
- Assigned volunteer PUT /deliveries/{id}/position while IN_TRANSIT accepts
  {"location":{"latitude":28.61,"longitude":77.21},"recordedAt":"<current UTC timestamp>"}.
  Client GPS capture is required. Old or duplicate readings are rejected. Authorized
  users fetch GET on the same path. WebSocket position:{id} hints refresh the owner,
  citizen and administrators. Only the latest point is kept. Points become unavailable
  after five minutes or when transit ends. Treat GPS as sensitive, unverified input.
- GET /deliveries/{id}/route returns OSRM driving geometry, distance, duration and steps
  from warehouse to request for active assignments. Explicitly blocked pairs are refused.
  Use /routes for a provided graph with closure IDs. OSRM does not infer live flood
  closures, use GPS as the origin or optimize a fleet. Check conditions manually.
  The local map covers New Delhi. Map data copyright OpenStreetMap contributors, ODbL.
  Credit https://www.openstreetmap.org/copyright in any map UI. Extract source:
  https://download.bbbike.org/osm/bbbike/NewDelhi/
- GET /forecast/{resourceId} is admin-only. The model estimates today's UTC total
  from the previous 84 completed UTC days of verified or confirmed requests. It fits
  a seven-day lag ridge regression, falling back to a seven-day mean when fewer than
  14 days have demand. Redis caches estimates for five minutes. This is an experimental
  statistical baseline with synthetic tests only. It does not alter allocations.

## Tests and staging

Run mvn verify, then docker compose -p backend build api and python validate_compose.py.
The disposable stack requires the images listed in .github/workflows/backend.yml.
Tests use synthetic map coordinates, simulated delivery channels and separate test
credentials. The model test uses synthetic periodic data. See VALIDATION.md.

CI is prepared for this backend directory as the repository root. On a GitHub Actions
runner it builds, tests and runs the isolated stack. Deployment is manual on main only.
No code was pushed, no host was provisioned and no paid cloud services were started.

To use an existing x86-64 Linux host such as an EC2 instance, install Docker Compose,
copy compose.staging.yaml to /opt/aidnexus, and provision a private .env.staging
there. Supply DB_URL, DB_USER, DB_PASSWORD, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
and FRONTEND_ORIGIN. Use a dedicated PostgreSQL database with PostGIS and a least-
privileged runtime account. Plan database migrations and take a restorable backup.
Configure Spring Mail, SMS_URL, SMS_TOKEN, OSRM_URL, ENABLE_REDIS and SPRING_DATA_REDIS_HOST
for trusted services as appropriate. Only use the current plaintext Kafka producer on
a protected internal test network. Public deployment needs transport security, provider
verification, access review, alerting, backup retention and an operator-approved rollback.

Configure a protected GitHub staging environment with DEPLOY_HOST (user@host), DEPLOY_KEY
and independently verified DEPLOY_KNOWN_HOSTS. The explicit deploy input transfers the tested
image over SSH. The remote service binds loopback only. Configure a TLS proxy separately.
The workflow checks readiness. Keep the previous image and compatible database backup
for manual rollback. The remote workflow has not been run in this workspace.
