#!/bin/sh
# Daily database backup. Add to the server's crontab, e.g.:
#   15 2 * * * cd /opt/guavaa && ./deploy/backup.sh >> backups/backup.log 2>&1
set -eu
mkdir -p backups
docker compose --env-file .env.production exec -T db pg_dump -U guavaa guavaa | gzip > "backups/guavaa-$(date +%F).sql.gz"
find backups -name 'guavaa-*.sql.gz' -mtime +30 -delete
echo "$(date) backup ok"
