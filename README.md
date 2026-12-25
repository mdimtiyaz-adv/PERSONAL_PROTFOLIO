# PERSONAL_PROTFOLIO

Full-stack personal portfolio using a Next.js frontend and a Java 21 LTS/Javalin REST API.

## Run locally

You need Java 21 and Node.js.

### Backend

From the repository root, build and run the executable JAR:

```powershell
.\backend\mvnw.cmd -f backend\pom.xml clean package
$env:RESEND_API_KEY = "<your Resend API key>"
$env:RESEND_FROM_EMAIL = "<verified sender address>"
$env:CONTACT_TO_EMAIL = "<destination inbox>"
java -jar backend\target\portfolio-backend-1.0-SNAPSHOT.jar
```

Set real Resend values in the same PowerShell session before starting the
backend. Do not commit credentials or put them in frontend environment
variables. Without these settings the API starts, but contact submissions
return `503`.

The API listens on `http://localhost:7070` by default. The backend reads the
hosting platform's `PORT` value when present and uses `FRONTEND_ORIGIN` to
restrict browser access. Local development allows both
`http://localhost:3000` and `http://127.0.0.1:3000`.
Keep the backend running in its own terminal while using the frontend.
Portfolio data is held in memory.
Contact submissions are sent through Resend and are not persisted. To enable
delivery, set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in
the backend process environment before starting it. Without these values the
API starts normally, but `POST /api/contact` returns `503`.

### Frontend

If `frontend/.env.local` does not exist, create it with the API base URL:

```powershell
Set-Location frontend
if (-not (Test-Path .env.local)) {
  Set-Content .env.local 'NEXT_PUBLIC_API_BASE_URL=http://localhost:7070/api'
}
npm install
npm run dev
```

The frontend is available at `http://localhost:3000`. Keep any existing
`.env.local` values and ensure `NEXT_PUBLIC_API_BASE_URL` points to the backend.
Projects and skills are loaded from the Java API. The contact form
posts directly to `POST /api/contact`; it does not submit through the Next.js
contact API route.

## Deploy to Vercel and Render

1. Create a Render Blueprint from this repository using `render.yaml`. For the
   initial backend deployment, set `FRONTEND_ORIGIN` to
   `http://localhost:3000` if the Vercel URL is not available yet. Render
   provides the backend HTTPS URL and sets `PORT`; `/health` is its health
   check.
2. Import this repository into Vercel and set its **Root Directory** to
   `frontend`. Set `NEXT_PUBLIC_API_BASE_URL` to
   `https://<your-render-service>.onrender.com/api` for the Production
   environment, then deploy. Next.js embeds this public variable at build time.
3. After deploying the frontend, replace Render's `FRONTEND_ORIGIN` with the
   exact frontend origin, such as `https://<your-site>.vercel.app` (no path),
   and redeploy the backend.
4. Enter `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in the
   unsynced backend environment settings declared by `render.yaml`. Never put
   the Resend API key in a `NEXT_PUBLIC_` variable or frontend settings. The
   contact endpoint returns `503` until these backend values are configured.

## Test and validate

Build the backend and run its tests from the repository root:

```powershell
.\backend\mvnw.cmd -f backend\pom.xml clean package
```

Run frontend checks from `frontend/`:

```powershell
Set-Location frontend
npm test
npm run lint
npx tsc --noEmit
npm run build
```

The Playwright suite uses the packaged JAR, starts the Java backend and a local
Resend stub, and reuses an existing frontend dev server when available. Do not
leave a separately started backend running while `npm test` runs. The tests do
not send real email. See
[docs/api-documentation.md](docs/api-documentation.md) for endpoint contracts,
configuration, and direct API testing guidance.
