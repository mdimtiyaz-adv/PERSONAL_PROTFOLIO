# API & Service Communication Contracts

The repository currently has one Javalin backend process and a Next.js frontend; the Java process has no registered API routes yet. The requested backend surface is six synchronous JSON endpoints, with contact delivery delegated to Resend.

## Service Catalog

| Service | Port | Category | Purpose |
|---|---:|---|---|
| `portfolio-backend` | 7070 | API Layer | Java/Javalin REST API; requested routes are not implemented yet |
| `portfolio-frontend` | 3000 (development) | API Layer | Next.js portfolio UI and current `/api/contact` handler |
| Resend | 443 | Infrastructure | External email delivery for contact submissions |

## API Endpoints Inventory

### Existing implementation

| Service | Method | Path | Request Type | Response Type |
|---|---|---|---|---|
| `portfolio-frontend` | POST | `/api/contact` | JSON `ContactRequest` | JSON success or error; 200, 400, 500, 502, or 503 |

The current Next.js handler validates `name`, `address`, and `number`, then sends an email through Resend. The browser currently calls this same-origin route.

### Requested Java backend endpoints

These routes are specified for the backend but are not implemented in the current Java source.

| Service | Method | Path | Request Type | Response Type |
|---|---|---|---|---|
| `portfolio-backend` | GET | `/api/projects` | None | `List<ProjectResponse>`; 200 |
| `portfolio-backend` | GET | `/api/projects/{id}` | Path `id` (stable project slug) | `ProjectResponse`; 200 or JSON 404 |
| `portfolio-backend` | GET | `/api/projects/featured` | None | `List<ProjectResponse>`; 200 |
| `portfolio-backend` | GET | `/api/skills` | None | `List<SkillGroupResponse>`; 200 |
| `portfolio-backend` | GET | `/api/experiences` | None | `List<ExperienceResponse>`; 200; initially empty |
| `portfolio-backend` | POST | `/api/contact` | JSON `ContactRequest` | JSON `ContactResponse` or `ErrorResponse`; 200, 400, 500, 502, or 503 |

Contact requests are validated and sent to Resend; the backend does not persist submissions. The existing frontend route remains unchanged and continues to serve the current browser form unless routing is changed in a future task.

## Management & Observability Endpoints

| Service | Endpoint | Custom Metrics |
|---|---|---|
| `portfolio-backend` | None currently specified | None |

The planned startup smoke check can use `GET /api/projects`; no separate health or metrics endpoint is in scope.

## DTOs & Contracts

- `ProjectResponse` is the immutable JSON response for a portfolio project; it includes a stable slug identifier and an explicit featured marker. `CaseStudyResponse` contains the nested case-study content.
- `SkillGroupResponse` is the immutable response for a skill category and its items.
- `ExperienceResponse` is the immutable response type for a future experience entry; the initial in-memory list is empty.
- `ContactRequest` is the contact form request; `ContactResponse` reports successful email submission, and `ErrorResponse` represents validation/configuration/provider errors.
- Jackson serializes the DTOs as camel-case JSON. The request/response shape follows the existing frontend project, skills, and contact structures where available.

## Communication Patterns

- Client-to-Javalin communication is synchronous REST over JSON.
- The planned contact service calls Resend synchronously over HTTPS. Missing provider configuration maps to 503; provider rejection maps to 502; invalid contact data maps to 400. No retry or circuit-breaker policy is currently specified.
- Portfolio data is served from static in-memory Java lists. No database, message broker, cache, or service discovery is used.
- No authentication or authorization is planned; the requested endpoints are public. CORS is restricted to `http://localhost:3000`.
- The current Next.js contact route independently calls Resend. Because frontend changes are out of scope, the new Java endpoints can be tested directly but are not wired into the current frontend.

## Service Technology Matrix

| Service | Web | Data Access | Discovery | Gateway | Health | Cache | Metrics |
|---|---|---|---|---|---|---|---|
| `portfolio-backend` | Javalin | In-memory Java lists | None | None | None specified | None | None |
| `portfolio-frontend` | Next.js | None for current contact route | None | None | None specified | None | None |
| Resend | External HTTPS API | Provider-managed | N/A | None | Provider-managed | N/A | Provider-managed |

## Service Communication Sequence

<!-- mermaid-checked: every participant uses `participant Id as "Label"`, no \n in aliases/messages/notes, every alt/opt/loop closed by end, no `:` inside any alias -->
```mermaid
sequenceDiagram
    participant Client as "API Client"
    participant JavaApi as "Javalin Backend"
    participant PortfolioService as "Portfolio Service"
    participant Memory as "In-Memory Lists"
    participant ContactService as "Contact Service"
    participant Resend as "Resend Email API"

    Client->>JavaApi: GET /api/projects
    JavaApi->>PortfolioService: listProjects()
    PortfolioService->>Memory: readProjects()
    Memory-->>PortfolioService: ProjectResponse list
    PortfolioService-->>JavaApi: ProjectResponse list
    JavaApi-->>Client: 200 JSON project list

    Client->>JavaApi: POST /api/contact
    JavaApi->>ContactService: validate and submit contact
    alt Invalid contact request
        JavaApi-->>Client: 400 JSON error
    else Valid contact request
        alt Resend configuration missing
            ContactService-->>JavaApi: configuration unavailable
            JavaApi-->>Client: 503 JSON error
        else Resend configured
            ContactService->>Resend: POST email
            alt Email accepted
                Resend-->>ContactService: accepted
                ContactService-->>JavaApi: submitted
                JavaApi-->>Client: 200 JSON success
            else Email rejected
                Resend-->>ContactService: rejected
                ContactService-->>JavaApi: provider failure
                JavaApi-->>Client: 502 JSON error
            end
        end
    end
```
