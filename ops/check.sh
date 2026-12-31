#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
[ "${GITHUB_ACTIONS:-}" = true ] || exit 1
export RELEASE=ci SITE_HOST=localhost DB_PASSWORD=$(openssl rand -hex 24)
export SPRING_MAIL_HOST=mail SPRING_MAIL_PORT=1025 MAIL_FROM=admin@example.test
export JWT_SECRET=$(openssl rand -hex 32)
dc() { docker compose -p aidnexus-ci -f production.yaml -f ci.yaml "$@"; }
dc up -d
trap 'dc down -v' EXIT
curl -kfsS --retry 35 --retry-all-errors --retry-delay 3 https://localhost/ready -o /tmp/ready || { dc logs --tail 180 api; exit 1; }
grep -q UP /tmp/ready
curl -kfsS https://localhost/ | grep -qi '<html'
curl -kfsS https://localhost/api/impact >/dev/null
touch production.env
COMPOSE_PROJECT_NAME=aidnexus-ci sh backup.sh
dc exec -T db createdb -U aidnexus restore_check
dc exec -T db pg_restore -U aidnexus -d restore_check --exit-on-error < "$(ls -t backups/*.dump | head -1)"
dc exec -T db psql -U aidnexus -d restore_check -v ON_ERROR_STOP=1 -c 'SELECT count(*) FROM requests'
