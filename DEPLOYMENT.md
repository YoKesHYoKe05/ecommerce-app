# Production Deployment

## 1. Prepare server
- Use a Linux VM with Docker and Docker Compose installed.
- Point your domain DNS A record to the VM public IP.
- Open inbound ports: `80`, `443`.

## 2. Configure environment
```bash
cp .env.prod.example .env.prod
# edit .env.prod with real values
```

## 3. Launch production stack
```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml up --build -d
```

## 4. Verify
```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml ps
docker compose --env-file .env.prod -f docker-compose.prod.yml logs -f caddy
```

Open: `https://<your-domain>`

## Notes
- Only Caddy exposes ports publicly. Backend and DB stay internal.
- Caddy automatically provisions and renews TLS certificates.
- Keep `.env.prod` private and never commit it.

## Update deploy
```bash
git pull
docker compose --env-file .env.prod -f docker-compose.prod.yml up --build -d
```

## Stop
```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml down
```
