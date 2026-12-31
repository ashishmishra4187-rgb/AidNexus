#!/bin/bash
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
docker network create render-test
docker run -d --network render-test --name pg -e POSTGRES_PASSWORD=ci-only postgis/postgis:16-3.4
timeout 90 bash -c 'until docker exec pg pg_isready -h 127.0.0.1 -U postgres; do sleep 2; done'
docker run -d --memory=512m --network render-test --name site -p 127.0.0.1:10000:10000 \
  -e RENDER_EXTERNAL_HOSTNAME=localhost -e PORT=10000 \
  -e DB_URL=jdbc:postgresql://pg/postgres -e DB_USER=postgres -e DB_PASSWORD=ci-only -e JWT_SECRET=$(openssl rand -hex 32) render-test
curl -fsS --retry-all-errors --retry 40 --retry-delay 2 http://127.0.0.1:10000/ready || { docker logs site; exit 1; }
curl -fsS http://127.0.0.1:10000/ | grep -i '<html'
curl -fsS http://127.0.0.1:10000/api/impact
