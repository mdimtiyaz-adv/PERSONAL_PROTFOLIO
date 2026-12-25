# Runtime Validation Report

**Generated**: 2026-12-25T19:39:26+05:45  
**Target**: `frontend/` integrated with `backend/`

## Summary

| Step | Status | Exit Code | Details |
|------|--------|-----------|---------|
| Startup | PASS | 0 | Playwright confirmed the Java API ready at `http://localhost:7070/api/projects`; the existing frontend server at `http://localhost:3000` was reused. Backend startup was logged at approximately 2.6 seconds. |
| Backend tests | PASS | 0 | `.\mvnw.cmd clean test` from `backend/`: 20 tests, 20 passed, 0 failed, 0 skipped; compiled with Java release 21. |
| Frontend lint | PASS | 0 | `npm run lint`; 0 errors and one existing `<img>` optimization warning in `Hero.tsx`. |
| Frontend type-check | PASS | 0 | `npx tsc --noEmit`. |
| Frontend build | PASS | 0 | `npm run build`; production build completed. |
| E2E tests | PASS | 0 | `npm test`; 6 Playwright Chromium tests passed across 3 spec files. |
| Backend package | PASS | 0 | `.\mvnw.cmd clean package` from `backend/`; shaded JAR created for Java 21. |

**Overall**: PASS

## Environment

- Docker: AVAILABLE (`docker info` succeeded); no container-managed infrastructure is required.
- Node.js: AVAILABLE (`v24.13.1`).
- Playwright: AVAILABLE (`1.66.1`); Chromium E2E tests ran successfully.
- Infra tier: Local application plus a local Resend HTTP stub; no database or real external email service.
- Browser tier: Playwright Chromium.

## E2E Coverage

| Spec | Journeys |
|------|----------|
| `e2e/projects.spec.ts` | Renders API projects and preserves case-study interactions; loading state; empty response and retry after API failure. |
| `e2e/contact.spec.ts` | Submits the form once through the backend and local email stub; displays backend validation errors. |

Contact tests route Resend to the local test stub. No real email was sent.

## Legacy Test Migration

Not applicable: the Playwright suite was added for this integration; no existing browser suite was reused or rewritten.

## Responsive Browser Check

The home page and `/book` contact form were checked at rendered viewport widths of 320, 375, 767, and 1023 CSS pixels. Neither page had horizontal overflow at any tested width, and all four contact fields remained present. No responsive corrections were needed.

## Known Gaps

- There is no database or authentication in this application, so persistence and authenticated-user journeys are not applicable.
- The Resend provider is represented by a local stub; real provider delivery was intentionally not tested.
- The lint warning for the existing `<img>` in `Hero.tsx` is unrelated to this integration.
