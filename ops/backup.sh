#!/bin/sh
set -eu
umask 077
cd "$(dirname "$0")"
mkdir -p backups
out="backups/aidnexus-$(date -u +%Y%m%dT%H%M%SZ).dump"
trap 'rm -f "$out.tmp"' EXIT
export RELEASE=backup
db() { docker compose --env-file production.env -f production.yaml exec -T db "$@"; }
db pg_dump -U aidnexus -Fc aidnexus > "$out.tmp"
db pg_restore -l < "$out.tmp" > /dev/null
mv "$out.tmp" "$out"
find backups -name 'aidnexus-*.dump' -type f -mtime +14 -delete
