# Deploying Guavaa.io to your own server

Stack: Docker Compose running Postgres 16, the Next.js app and Caddy (automatic HTTPS).

## 1. Server
- A Linux VPS (Ubuntu 24.04 is fine) with at least 1 GB RAM, 2 GB if you build on it.
- Install Docker Engine and the Compose plugin: https://docs.docker.com/engine/install/ubuntu/
- Open ports 80 and 443 in the firewall. Keep SSH (22) open; close everything else.

## 2. Domain
At your registrar, add DNS records pointing at the server's public IP:
- `A  guavaa.io      -> <server IP>`
- `A  www.guavaa.io  -> <server IP>`
Wait until `ping guavaa.io` shows the server IP before step 4, or Caddy can't get a certificate.

## 3. Code and settings
```
sudo mkdir -p /opt/guavaa && sudo chown $USER /opt/guavaa
git clone https://github.com/gunn3rfourlif3/guava-io.git /opt/guavaa
cd /opt/guavaa
cp .env.production.example .env.production
nano .env.production          # fill in every value
chmod 600 .env.production
```
Generate random secrets with `openssl rand -hex 32`.

## 4. Start
```
docker compose --env-file .env.production up -d --build
docker compose logs -f app     # Ctrl+C to stop watching
```
Open https://guavaa.io. The database table is created automatically on first start.

## 5. PayFast
1. In the PayFast dashboard, set the same passphrase you put in `.env.production`.
2. With `PAYFAST_MODE=sandbox`, place a test order. Check `/admin/orders` shows it as **paid**.
3. Switch to `PAYFAST_MODE=live` with your live merchant ID and key, run
   `docker compose --env-file .env.production up -d` and make one small real purchase.

## 6. Backups
```
mkdir -p backups && crontab -e
15 2 * * * cd /opt/guavaa && ./deploy/backup.sh >> backups/backup.log 2>&1
```
Copy the `backups/` folder off the server regularly. A backup on the same machine is not a backup.

Restore: `gunzip -c backups/guavaa-YYYY-MM-DD.sql.gz | docker compose --env-file .env.production exec -T db psql -U guavaa guavaa`

## Updating
```
cd /opt/guavaa && git pull
docker compose --env-file .env.production up -d --build
```
If `db/schema.sql` changes, apply it by hand:
`docker compose --env-file .env.production exec -T db psql -U guavaa guavaa < db/schema.sql`
