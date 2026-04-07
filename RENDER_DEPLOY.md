# Deploy to Render

This repo includes `render.yaml` for one-click Blueprint deploy.

## Before you start
- Push this code to GitHub.
- Create a Render account and connect your GitHub.

## Deploy steps
1. In Render Dashboard, click **New +** -> **Blueprint**.
2. Select this repository and branch.
3. Render will detect `render.yaml` and show 3 services:
   - `cartnova-frontend` (web)
   - `cartnova-backend` (web)
   - `cartnova-mysql` (private service with disk)
4. Set secret environment values when prompted:
   - `DB_PASSWORD`
   - `MYSQL_PASSWORD` (use same value as `DB_PASSWORD`)
   - `MYSQL_ROOT_PASSWORD`
5. Click **Apply**.
6. Wait for all services to become live.
7. Open `cartnova-frontend` URL from Render.

## Important notes
- MySQL uses a persistent disk (10 GB) and requires a paid instance (`starter`) on Render.
- Backend and frontend are configured to communicate over Render private networking.
- If backend fails DB auth, verify `DB_PASSWORD` and `MYSQL_PASSWORD` are identical.

## Redeploy after changes
- Push to your connected branch. Render auto-deploys.
