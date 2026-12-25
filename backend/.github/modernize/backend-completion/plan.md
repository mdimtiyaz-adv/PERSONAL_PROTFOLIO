# Implementation Plan: Portfolio Backend Completion

**Date**: 2026-12-25 | **Spec**: User-provided backend requirements in this conversation

## Summary

Complete the standalone Java 21/Javalin REST backend with static portfolio read APIs and a validated Resend-backed contact endpoint. Keep all portfolio data in immutable in-memory lists, leave the Next.js frontend untouched, and provide unit, API, CORS, and startup test steps before considering the backend complete.

## Technical Context

**Language/Version**: Java 21 LTS  
**Primary Dependencies**: Maven, Javalin 6.7.0, Jackson 2.18.3; add JUnit Jupiter and Javalin TestTools for tests  
**Storage**: No database; immutable in-memory Java lists for portfolio data; contact submissions are not persisted  
**Testing**: Maven `clean test`; JUnit 5 unit tests and Javalin in-process HTTP integration tests; local Resend HTTP stub  
**Target Platform**: Standalone backend on port 7070; allow CORS only from `http://localhost:3000`  
**Performance Goals**: No numeric target specified; static-data read endpoints should be in-process and have no database latency  
**Constraints**: Keep Java 21, Maven, Javalin, and Jackson; simple controller/service/data layering; no admin/authentication, database, or frontend modifications; contact mail uses Resend configuration from environment variables.

## User Requirements

- **REQ-001**: Use Java 21 LTS, Maven, Javalin, and Jackson to expose JSON REST endpoints.
- **REQ-002**: Use simple layers and isolate framework wiring so the domain/data/services can later move to Spring Boot without changing the API contract.
- **REQ-003**: Keep portfolio data in hardcoded in-memory Java lists; do not add a database or persist contact submissions.
- **REQ-004**: Implement `GET /api/projects`, `GET /api/projects/{id}`, and `GET /api/projects/featured`.
- **REQ-005**: Implement `GET /api/skills`.
- **REQ-006**: Implement `GET /api/experiences`; return an empty list until experience entries are supplied.
- **REQ-007**: Implement `POST /api/contact`; validate the current form fields, send valid requests through Resend, and do not store submissions.
- **REQ-008**: Configure CORS for the exact origin `http://localhost:3000`.
- **REQ-009**: Do not add an admin dashboard, authentication, or authorization.
- **REQ-010**: Do not modify the existing Next.js frontend.
- **REQ-011**: Include executable backend testing phases covering API contracts, validation, CORS, contact-provider outcomes, and startup.

## Constitution Check

No repository constitution was found. The plan passes the explicit user constraints: Java 21 is retained, no database or auth is added, contact requests are not stored, and frontend source/configuration remains out of scope.

## Applied Guidelines

- No matching top-level migration guideline applies to a new Javalin REST backend with static data.
- API contracts are captured in `.github/modernize/assessment/engines/facts/api-service-contracts.md`.

## Implementation Steps

### Phase 1: Setup

#### Step 1.1: Establish backend test tooling
- **Requirements**: REQ-001, REQ-011
- **Design inputs**: API contract; existing `backend/pom.xml`
- **Description**: Add JUnit Jupiter and Javalin TestTools as test-scoped dependencies aligned with the existing Javalin version. Ensure Maven Surefire discovers the tests through the existing `mvn test` lifecycle; do not change the Java release or production dependency versions.

#### Step 1.2: Make Javalin application assembly testable
- **Requirements**: REQ-001, REQ-002, REQ-011
- **Design inputs**: Existing `backend/src/main/java/com/portfolio/Main.java`
- **Description**: Extract app creation and route registration into a `PortfolioApplication` factory with injectable `ApplicationConfig`, including a test-overridable Resend endpoint. Keep `Main` as the small process entry point that starts the factory-created app on port 7070. Tests must be able to create the same app without owning a fixed port.

**Tasks**

- [x] T001 [Plan:1.1] Add JUnit Jupiter and Javalin TestTools test dependencies in `backend/pom.xml`; verify Maven resolves and compiles the test dependencies.
- [x] T002 [Plan:1.2] Create `backend/src/main/java/com/portfolio/PortfolioApplication.java` and injectable `backend/src/main/java/com/portfolio/config/ApplicationConfig.java`; update `backend/src/main/java/com/portfolio/Main.java` to start it on port 7070.

### Phase 2: Foundational API behavior

#### Step 2.1: Configure CORS and consistent JSON errors
- **Requirements**: REQ-001, REQ-008, REQ-009, REQ-010
- **Design inputs**: API contract; existing Next.js contact error shape in `frontend/src/app/api/contact/route.ts`
- **Description**: Configure Jackson JSON handling, one JSON error shape compatible with the current `{ "error": "..." }` response, and CORS for only `http://localhost:3000`. Support the required GET/POST methods and preflight OPTIONS. Keep all API routes public; do not introduce auth middleware or frontend changes.

**Tasks**

- [x] T003 [Plan:2.1] Add failing `backend/src/test/java/com/portfolio/api/ApiConfigurationTest.java` cases for allowed-origin CORS, rejected origins, preflight, and consistent JSON errors.
- [x] T004 [Plan:2.1] Implement CORS and JSON exception handling in `backend/src/main/java/com/portfolio/config/CorsConfig.java` and `backend/src/main/java/com/portfolio/api/ApiErrorHandler.java`, then register them in `PortfolioApplication`.

### Phase 3: User Story 1 — Portfolio read APIs (Priority: P1)

**Goal**: Serve the existing portfolio project and skill content plus an initially empty experience list without a database.

**Independent Test**: Start the testable Javalin app in-process; verify project list/detail/featured, skills, and experiences responses and error codes using HTTP requests.

#### Step 3.1: Define immutable portfolio data and in-memory sources
- **Requirements**: REQ-002, REQ-003, REQ-004, REQ-005, REQ-006
- **Design inputs**: Project shape in `frontend/src/components/sections/Projects.tsx`; skill categories in `frontend/src/components/sections/Skills.tsx`; user decision to leave experiences empty
- **Description**: Create immutable Java records for project/case-study, skill-group, and experience responses, and an in-memory data source backed by immutable lists. Copy the existing project and skill content into Java without editing the frontend. Use stable lowercase project slugs for `{id}` and a `featured` flag for the featured endpoint. Keep the initial experience list empty.

#### Step 3.2: Implement project read endpoints
- **Requirements**: REQ-002, REQ-003, REQ-004, REQ-008, REQ-011
- **Design inputs**: `.github/modernize/assessment/engines/facts/api-service-contracts.md`
- **Description**: Add project service/controller layers for list, detail, and featured queries. Return the shared project response shape; return JSON 404 for an unknown slug. Register `/api/projects/featured` before `/api/projects/{id}` so the fixed route cannot be captured as an ID.

#### Step 3.3: Implement skills and experiences endpoints
- **Requirements**: REQ-002, REQ-003, REQ-005, REQ-006, REQ-008, REQ-011
- **Design inputs**: `.github/modernize/assessment/engines/facts/api-service-contracts.md`; `frontend/src/components/sections/Skills.tsx`
- **Description**: Add service/controller layers for `GET /api/skills` and `GET /api/experiences`. Return existing skill groups and an empty JSON array for experiences until entries are supplied.

**Tasks**

- [x] T005 [US1] [Plan:3.2] Add failing in-process HTTP contract tests in `backend/src/test/java/com/portfolio/api/ProjectControllerTest.java` for list, slug detail, unknown-slug 404, and featured filtering.
- [x] T006 [US1] [Plan:3.3] Add failing API tests in `backend/src/test/java/com/portfolio/api/PortfolioDataControllerTest.java` for skill category content and the initially empty experiences response.
- [x] T007 [US1] [Plan:3.1] Create `Project.java`, `CaseStudy.java`, `SkillGroup.java`, and `Experience.java` in `backend/src/main/java/com/portfolio/model/`; response records `ProjectResponse.java`, `CaseStudyResponse.java`, `SkillGroupResponse.java`, and `ExperienceResponse.java` in `backend/src/main/java/com/portfolio/dto/`; and hardcoded project/skill lists in `backend/src/main/java/com/portfolio/data/PortfolioData.java`.
- [x] T008 [US1] [Plan:3.2] Implement project services/controllers in `backend/src/main/java/com/portfolio/service/ProjectService.java` and `backend/src/main/java/com/portfolio/api/ProjectController.java`, then register the three project routes.
- [x] T009 [US1] [Plan:3.3] Implement `SkillService.java` and `ExperienceService.java` in `backend/src/main/java/com/portfolio/service/`, plus `SkillController.java` and `ExperienceController.java` in `backend/src/main/java/com/portfolio/api/`; register `/api/skills` and `/api/experiences`.

### Phase 4: User Story 2 — Validated contact delivery (Priority: P1)

**Goal**: Accept the existing contact form payload, validate it, send it through Resend, and never persist the submission.

**Independent Test**: Send valid and invalid JSON to the in-process Javalin app with a local fake Resend HTTP server; verify status/body mapping, provider payload, and that no storage layer is invoked.

#### Step 4.1: Define and test contact request validation and provider outcomes
- **Requirements**: REQ-002, REQ-007, REQ-011
- **Design inputs**: `frontend/src/app/api/contact/route.ts`; user confirmation to preserve Resend delivery
- **Description**: Match the existing `name`, `address`, and `number` JSON fields. Trim and reject blank values with 400; return 503 when required email configuration is absent; map provider rejection to 502 and unexpected failures to 500. Escape submitted values before embedding them in HTML email content.

#### Step 4.2: Add the Resend adapter and contact endpoint
- **Requirements**: REQ-001, REQ-002, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011
- **Design inputs**: API contract; existing Resend request behavior in `frontend/src/app/api/contact/route.ts`
- **Description**: Implement a small `EmailSender` boundary and a Resend HTTP adapter using the JDK `HttpClient`. Read `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` from environment configuration. The contact service must not depend on a repository or database. The current Next.js route remains untouched and continues to serve the existing browser form.

**Tasks**

- [x] T010 [US2] [Plan:4.1,4.2] Add failing `backend/src/test/java/com/portfolio/api/ContactControllerTest.java` cases for missing fields, valid input, missing configuration, provider rejection, and no persistence using the injectable app config and a local Resend HTTP stub.
- [x] T011 [US2] [Plan:4.1,4.2] Create `ContactRequest.java`, `ContactResponse.java`, and `ErrorResponse.java` in `backend/src/main/java/com/portfolio/dto/`, `ContactEmailConfig.java` in `backend/src/main/java/com/portfolio/config/`, and `EmailSender.java` plus `ResendEmailClient.java` in `backend/src/main/java/com/portfolio/service/`.
- [x] T012 [US2] [Plan:4.2] Implement `ContactService.java` in `backend/src/main/java/com/portfolio/service/` and `ContactController.java` in `backend/src/main/java/com/portfolio/api/`; register `POST /api/contact` without adding persistence.

### Phase 5: Cross-cutting verification and test readiness

#### Step 5.1: Verify startup, API behavior, and CORS
- **Requirements**: REQ-008, REQ-009, REQ-010, REQ-011
- **Design inputs**: Testing Strategy below; API contract
- **Description**: Run all backend tests on Java 21, verify the app starts on port 7070, exercise every route directly, and verify CORS from the specified origin. Do not change or use the frontend as a proxy; its current `/api/contact` route remains separate.

#### Step 5.2: Document endpoints and local verification
- **Requirements**: REQ-001, REQ-007, REQ-008, REQ-010, REQ-011
- **Design inputs**: API contract; final implemented response/error behavior
- **Description**: Fill the currently empty `docs/api-documentation.md` with method/path, request/response, status, CORS, and Resend configuration details. Correct the root `README.md` backend framework description and add backend run/test commands without changing frontend files.

**Tasks**

- [x] T013 [Plan:5.1] Add service unit tests in `backend/src/test/java/com/portfolio/service/ProjectServiceTest.java` and `ContactServiceTest.java` for static data filtering, contact validation, one-send behavior, and absence of persistence.
- [x] T014 [Plan:5.2] Document the Java endpoints, contact environment variables, CORS origin, and direct test commands in `docs/api-documentation.md`; update the backend framework description and run/test instructions in `README.md`.
- [ ] T015 [Plan:5.1,5.2] Run `mvn -f backend/pom.xml clean test` with JDK 21, start the backend on port 7070 with test configuration, smoke-test all six routes and CORS using direct HTTP requests and a local Resend stub, and record pass/fail/skip counts without changing the frontend or contacting Resend.

## Implementation Status

T001–T014 are implemented. The clean Java 21 Maven test suite passes (20 passed, 0 failed, 0 skipped), including in-process HTTP tests for all six routes, CORS, and a local Resend stub. T015 remains incomplete because the Java debugger launch tool reported a Maven build failure before starting the standalone process; no retry or alternate terminal launch was made. Therefore a separate port-7070 process smoke test is not confirmed.

## Project Structure

```text
backend/
  pom.xml
  src/
    main/java/com/portfolio/
      Main.java
      PortfolioApplication.java
      api/
      config/
      data/
      dto/
      model/
      service/
    test/java/com/portfolio/
      api/
      service/
docs/
  api-documentation.md
```

## Testing Strategy

- **appType**: API-only backend. The Next.js frontend is an unchanged external client for this scope.
- **Critical user journeys**:
  1. Request the project list, fetch one project by slug, and receive 404 for an unknown slug.
  2. Request featured projects and confirm every returned item is flagged as featured.
  3. Request skills and experiences; verify known skill groups and an empty experience array.
  4. Submit a valid contact request; confirm one Resend request is sent and no submission is persisted.
  5. Submit invalid contact input or simulate provider/configuration failures; verify 400/500/502/503 JSON error responses.
  6. Send an allowed-origin request and preflight from `http://localhost:3000`; verify the CORS response.
- **primaryValidationStack**: JUnit Jupiter unit tests + Javalin TestTools in-process HTTP tests; JDK `HttpServer` as a local Resend stub; Maven `clean test`; one direct startup/API smoke check on port 7070.
- **fallbackMatrix**:
  - `infra-tier`: Not applicable; no database, broker, cache, or container-managed service is required. Mock Resend with a local HTTP server. Docker is available but intentionally unused.
  - `browser-tier`: Not applicable to this API-only backend scope. No Playwright/browser tier is needed, and frontend changes are explicitly prohibited.
- **Environment requirements**: JDK 21 LTS and Maven. Docker and Node.js were detected, but neither is required for backend tests. No real Resend credentials or external network call is required in tests.
- **knownGaps**:
  - The current frontend posts to its own Next.js `/api/contact` route. With the frontend unchanged, it will not call the new Java endpoint; this plan validates the backend API directly and does not claim UI-to-Java integration.
  - The experiences endpoint initially returns an empty list until the owner supplies records.
  - Resend acceptance is tested against a local stub, not a real mailbox/provider account.
- **Test data strategy**: Use immutable hardcoded application lists. Create a fresh Javalin app for each API test; do not mutate shared data. Use an isolated local Resend stub per test and stop it after each case. No database cleanup is necessary.
- **Acceptance criteria**:
  - All requested paths return the documented JSON schema and status codes.
  - Unknown project slugs return 404; featured results are filtered by the explicit flag.
  - Experience response is `[]` until records are added.
  - Valid contact requests call the configured Resend adapter exactly once; invalid requests never call it; no contact data is written to storage.
  - Only `http://localhost:3000` receives the configured CORS allow-origin response.
  - `mvn -f backend/pom.xml clean test` succeeds on JDK 21, and startup/API smoke checks pass on port 7070.
- **Validation review expectations**: Confirm the test command exit code and pass/fail/skip counts; ensure the test suite does not call real Resend; verify no database, auth, admin, or frontend changes were added; verify the final compiler release remains 21.
- **Unit/integration test infrastructure**: Add JUnit Jupiter and Javalin TestTools; test through an app factory with random/in-process ports; use a local `HttpServer` stub for Resend. No shared test base class is needed beyond a small application-test fixture. Create test skeletons for API configuration, project/data controllers, contact controller, project service, and contact service. Every implementation task must run `mvn -f backend/pom.xml test` and report pass/fail/skip counts; a failing test leaves the task incomplete.
- **Legacy Test Assets**: None discovered under `backend/src/test`; source: discovered; migration decision: N/A.

### Testing Runbook

1. With JDK 21 active, run `mvn -f backend/pom.xml clean test`. Require exit code 0 and report test counts.
2. Start the service on port 7070 using `mvn -f backend/pom.xml org.codehaus.mojo:exec-maven-plugin:3.5.0:java -Dexec.mainClass=com.portfolio.Main`.
3. Probe `GET /api/projects`, `GET /api/projects/{id}`, `GET /api/projects/featured`, `GET /api/skills`, and `GET /api/experiences` directly with an HTTP client.
4. Send `Origin: http://localhost:3000` on a GET and an OPTIONS preflight for POST; verify only that origin receives the CORS allow-origin header.
5. Exercise `POST /api/contact` in Javalin integration tests against the local Resend stub. Do not send a live email during tests.

## Dependencies & Execution Order

- Phase 1 establishes test dependencies and a reusable app factory.
- Phase 2 is blocking; CORS, JSON errors, and route registration are shared by all endpoints.
- Phase 3 and Phase 4 can proceed independently after Phase 2 if separate route registrars are maintained; both must use the shared API error/CORS configuration.
- Phase 5 depends on all endpoint phases and is the completion gate.
- Within each story, write the contract tests first, then models/configuration, services, and route handlers. Run module tests for each task.

## Requirement Mapping

| REQ ID | Description | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-001 | Java 21, Maven, Javalin, Jackson, JSON REST | 1.1, 1.2, 2.1, 5.2 | `backend/pom.xml`, `PortfolioApplication.java`, API DTOs, `README.md` |
| REQ-002 | Simple layers, maintainable and portable toward Spring Boot | 1.2, 3.1, 3.2, 3.3, 4.2 | `api/`, `service/`, `data/`, `model/`, app factory |
| REQ-003 | Hardcoded in-memory data, no database or contact persistence | 3.1, 3.2, 3.3, 4.2 | `PortfolioData.java`, data/API tests |
| REQ-004 | Project list, detail, and featured endpoints | 3.1, 3.2 | `ProjectController.java`, `ProjectControllerTest.java` |
| REQ-005 | Skills endpoint | 3.1, 3.3 | `SkillController.java`, `PortfolioDataControllerTest.java` |
| REQ-006 | Experiences endpoint, initially empty | 3.1, 3.3 | `ExperienceController.java`, empty-list API test |
| REQ-007 | Validated Resend contact delivery without storage | 4.1, 4.2 | `ContactController.java`, `ResendEmailClient.java`, contact tests |
| REQ-008 | CORS for `http://localhost:3000` | 2.1, 3.2, 3.3, 4.2, 5.1 | `CorsConfig.java`, CORS tests and smoke checks |
| REQ-009 | No admin/authentication/authorization | 2.1, 5.1 | Public route configuration and unauthenticated API tests |
| REQ-010 | Do not modify Next.js frontend | 2.1, 4.2, 5.1, 5.2 | Backend-only source scope; review diff and document integration boundary |
| REQ-011 | Provide executable tests and readiness phases | 1.1, 1.2, 2.1, 3.2, 3.3, 4.1, 4.2, 5.1, 5.2 | Backend JUnit/Javalin tests, local Resend stub, smoke commands |

## Complexity Tracking

No constitution violations or unnecessary infrastructure were identified.
