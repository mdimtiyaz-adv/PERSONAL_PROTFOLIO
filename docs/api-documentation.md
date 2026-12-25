# Backend API

The Java 21/Javalin service listens on `http://localhost:7070` by default.
`PORT` overrides the listening port for deployment platforms. All `/api`
endpoints return JSON. Portfolio content is held in immutable in-memory lists;
contact submissions are sent to Resend and are not persisted. The API endpoints
are public and do not require authentication.

`GET /health` returns `200` with plain-text `ok` for platform health checks.

## Projects

| Method | Path | Success response | Errors |
|---|---|---|---|
| `GET` | `/api/projects` | Array of all project objects | — |
| `GET` | `/api/projects/{id}` | One project identified by its stable slug | `404` if the slug is unknown |
| `GET` | `/api/projects/featured` | Array of featured project objects | — |

Each project contains `id`, `title`, `description`, `stack`, `tone`, `preview`,
`previewAlt`, `caseStudy`, `github`, and `featured`. `previewFit` and `demo` are
omitted when not set. `caseStudy` contains `overview`, `problem`, and `features`.
The current six project records use lowercase slugs; the first three displayed
projects are provisionally marked featured.

Example:

```json
{
  "id": "aapat-saathi",
  "title": "Aapat saathi",
  "description": "An emergency response platform connecting people with essential safety resources, rapid assistance, and real-time support.",
  "stack": ["React.js", "node.js", "MongoDB"],
  "tone": "project-tone-sunset",
  "preview": "/projects/aapat-saathi.webp",
  "previewAlt": "Aapat Saathi emergency response landing page",
  "caseStudy": {
    "overview": "Aapat Saathi is an emergency-response platform for people who need urgent help and the organizations that coordinate it.",
    "problem": "It targets the delay and confusion between reporting an incident, identifying the appropriate response group, and following progress.",
    "features": ["An SOS flow available from the public landing page without signing in."]
  },
  "github": "https://github.com/mdimtiyaz-adv/Aapat_Saathi",
  "demo": "https://aapat-saathi-final-krsp.vercel.app/",
  "featured": true
}
```

## Skills

| Method | Path | Success response |
|---|---|---|
| `GET` | `/api/skills` | Array of skill groups, each with `name` and `items` |
Each skill group has the shape `{ "name": "frontend", "items": ["React", "Next.js"] }`.

## Contact

`POST /api/contact` accepts JSON with four non-blank string fields:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "subject": "Portfolio inquiry",
  "message": "I would like to discuss a project."
}
```

On success it returns `200`:

```json
{ "success": true }
```

The backend trims the submitted text and sends it to Resend. Configure these
environment variables in the backend process before expecting delivery:

- `RESEND_API_KEY`: Resend API key.
- `RESEND_FROM_EMAIL`: verified sender address.
- `CONTACT_TO_EMAIL`: destination address.
- `RESEND_API_URL`: optional provider endpoint override; defaults to
  `https://api.resend.com/emails`. Tests use a local stub through this setting.

Values embedded in the HTML email are escaped. The request is never stored.

| Status | Meaning |
|---|---|
| `400` | Malformed JSON or missing, blank, or non-string contact fields |
| `502` | Resend rejects the email request |
| `503` | One or more required Resend settings are missing |
| `500` | Unexpected or transport failure; details are logged server-side |

All error bodies use `{ "error": "..." }`.
The contact form sends `name`, `email`, `subject`, and `message` directly to
this endpoint. Do not send a valid request to a configured production Resend
account just to test the API; use the automated tests and their local stub.

## CORS

Local development allows `http://localhost:3000` and
`http://127.0.0.1:3000`. When `FRONTEND_ORIGIN` is set to a deployed frontend
origin, only that exact origin (scheme and host, no path) is allowed. The
backend supports the API's `GET` and `POST` requests and browser preflight
`OPTIONS`. Other origins do not receive an `Access-Control-Allow-Origin`
response header.

## Frontend integration

The Next.js frontend reads its API base URL from
`NEXT_PUBLIC_API_BASE_URL`. For local development, set it to
`http://localhost:7070/api` in `frontend/.env.local`. The frontend uses:

- `GET /projects` for the projects section.
- `GET /skills` for the skills section.
- `POST /contact` for the contact form.

These paths are relative to the configured API base URL. The old Next.js
`/api/contact` handler is not used by the portfolio contact form.

For production, set `NEXT_PUBLIC_API_BASE_URL` to the backend's public HTTPS
URL ending in `/api` in the Vercel Production environment. Next.js embeds
`NEXT_PUBLIC_` values in the client bundle during the build, so redeploy after
changing this value. Set `FRONTEND_ORIGIN` on the backend to the exact deployed
frontend origin so browser requests pass CORS.

## Vercel and Render deployment

The repository's `render.yaml` and `backend/Dockerfile` define the Render Java
21 service and `/health` check. Render supplies `PORT`; the backend uses it
instead of the local default `7070`.

1. Create the backend from the Render Blueprint. If the frontend has not been
   deployed yet, temporarily set `FRONTEND_ORIGIN` to `http://localhost:3000`;
   update it after Vercel assigns the production URL.
2. Import this repository into Vercel with **Root Directory** set to `frontend`.
   Set `NEXT_PUBLIC_API_BASE_URL` to
   `https://<your-render-service>.onrender.com/api` and deploy the frontend.
3. Set Render's `FRONTEND_ORIGIN` to the exact Vercel origin, for example
   `https://<your-site>.vercel.app`, then redeploy the backend.
4. Configure `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in
   Render's backend environment settings. Keep these server-side; do not add
   secrets to Vercel's `NEXT_PUBLIC_` variables.

Verify the deployed backend with `GET https://<your-render-service>.onrender.com/health`
and the `/api/projects` and `/api/skills` endpoints. The
frontend and backend URLs must use HTTPS in production.

## Run and test

From the repository root, with Java 21 available (the Maven Wrapper downloads and
uses the configured Maven distribution), package and run the backend:

```powershell
.\backend\mvnw.cmd -f backend\pom.xml clean package
java -jar backend\target\portfolio-backend-1.0-SNAPSHOT.jar
```

Run backend unit and in-process HTTP tests with:

```powershell
.\backend\mvnw.cmd -f backend\pom.xml clean test
```

For the Playwright tests, build the JAR with the `clean package` command above,
then run `npm test` from `frontend/`. The test configuration starts the backend
from that JAR and a local Resend stub, and reuses an existing frontend dev
server when available. Stop any manually started backend before running the
suite. Tests do not send real email.

Once the backend is running, probe the read endpoints directly:

```powershell
Invoke-RestMethod http://localhost:7070/api/projects
Invoke-RestMethod http://localhost:7070/api/projects/aapat-saathi
Invoke-RestMethod http://localhost:7070/api/projects/featured
Invoke-RestMethod http://localhost:7070/api/skills
```

The JUnit tests use an in-process Javalin server and a local Resend stub; they
do not send real email.
