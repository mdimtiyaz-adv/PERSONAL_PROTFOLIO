# Research and Decisions

## Source and Scope

The feature specification is the user's explicit backend requirements and follow-up answers in this conversation. The repository's `docs/api-documentation.md`, `docs/architecture.md`, and `docs/database-design.md` are empty, so the plan relies on the user-provided contracts and source inspection. No repository constitution or project topology file was found.

## Decisions

### Portfolio response data

- **Decision**: `ProjectResponse` mirrors the existing project structure in `frontend/src/components/sections/Projects.tsx`, with a stable string `id` derived as a lowercase URL slug and a `featured` boolean for filtering.
  - **Rationale**: Current entries have titles but no IDs; URL-safe slugs make the requested path parameter stable and readable.
  - **Alternative**: Numeric IDs were not selected because they would need another mapping and are not present in the source data.
- **Decision**: Mark the first three existing project entries as featured by current display order; keep the flag editable in the Java data list.
  - **Rationale**: The requested endpoint needs a deterministic initial result and the homepage already supplies an ordering.
  - **Alternative**: Returning every project from the featured endpoint would make the endpoint indistinguishable from the list endpoint.
- **Decision**: `SkillGroupResponse` mirrors the categories and items in `frontend/src/components/sections/Skills.tsx`.
  - **Rationale**: This avoids inventing a second taxonomy and does not require frontend changes.
- **Decision**: Model `ExperienceResponse` with a stable ID, role, organization, location, start/end dates, summary, and technologies; keep the source list empty.
  - **Rationale**: The user explicitly selected an empty list until experience entries are supplied; the proposed record gives the endpoint a maintainable future shape.
  - **Alternative**: Fabricating experience records was rejected.

### Contact delivery

- **Decision**: Preserve the current Resend delivery behavior observed in `frontend/src/app/api/contact/route.ts`.
  - **Rationale**: The user selected Resend, and this keeps the existing contact flow's delivery behavior.
  - **Alternative**: Validate-only handling was rejected by the user.
- **Decision**: Keep the request fields as `name`, `address`, and `number`; trim and reject blank values, and HTML-escape values included in email content.
  - **Rationale**: These fields and basic validation match the current booking form and server route.
- **Decision**: Read provider credentials and sender/recipient settings from `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL`; do not persist request data or hardcode credentials.
  - **Rationale**: Environment configuration avoids committing secrets and keeps deployment settings outside Java code.
  - **Alternative**: Hardcoding the recipient and provider values in source was rejected.
- **Decision**: Use a local HTTP stub for Resend in tests; never send test mail to the real provider.
  - **Rationale**: Test provider payload/status behavior deterministically without external credentials.

### Frontend boundary

- **Decision**: Leave the Next.js frontend untouched. Its existing booking form posts to its own `/api/contact` route; frontend-to-Java routing is outside this plan.
  - **Rationale**: The user prohibited frontend changes; direct Java API tests satisfy the backend testing scope.
  - **Alternative**: Changing the form URL or adding a Next.js proxy was rejected by the user.
- **Decision**: Do not add browser E2E to this backend-only plan.
  - **Rationale**: No frontend changes or UI flows are in scope; API behavior is verified through Javalin HTTP tests and direct smoke requests.

### Test environment

- Existing JDK 21.0.12 and Maven 3.10.3 are available. Docker and Node.js 24.13.1 are also available, but no container infrastructure is needed because there is no database or broker.
- No backend test sources were present before this plan. JUnit Jupiter and Javalin TestTools are the proposed test dependencies.

## Alternatives Considered

- Database-backed portfolio content was rejected because the user explicitly selected static in-memory lists and no database.
- Browser changes or a Next.js proxy were rejected because frontend changes are expressly out of scope.
- Persisting contact submissions was rejected; validated requests are sent through Resend only.
