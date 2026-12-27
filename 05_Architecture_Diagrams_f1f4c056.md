# KLE Connect — Architecture and Interaction Diagrams

| Document control | Value |
|---|---|
| Document ID | KLE-ARCH-005 |
| Version | 4.0 |
| Status | Finalized logical architecture; production integration deferred |
| Revision date | 27 December 2026 |
| Notation | Mermaid |

## 1. Purpose

Describe the current functional prototype boundary, role routing, onboarding and future production responsibilities. These are logical diagrams, not evidence of deployed backend services.

## 2. System context

```mermaid
flowchart TB
    Visitor[Visitor]
    Student[Student]
    Professor[Professor]
    Principal[Principal]
    Admin[Main Admin]
    Site[KLE Connect - single college]
    Visitor -->|Common public homepage| Site
    Student -->|Student Sign In| Site
    Professor -->|Professor Sign In| Site
    Principal -->|Same Professor Sign In| Site
    Admin -->|Private administrative route| Site
    Site -->|Role-resolved dashboard| Student
    Site -->|Role-resolved dashboard| Professor
    Site -->|Role-resolved dashboard| Principal
    Site -->|Private admin dashboard| Admin
```

## 3. Prototype and future architecture

```mermaid
flowchart TB
    subgraph Current[Current functional prototype]
      Browser[Browser]
      UI[Existing KLE Connect frontend]
      MockAuth[Mock authentication and role resolver]
      MockData[Dummy data and local mock state]
      Sim[Simulated analytics, errors and activity]
      AI[Three scoped AI features using approved records]
      Ann[Dynamic announcement selector and ticker]
      Browser --> UI
      UI <--> MockAuth
      UI <--> MockData
      UI <--> Sim
      UI <--> AI
      UI <--> Ann
    end
    subgraph Later[Later production integration - not current]
      FE[Frontend]
      API[Trusted backend/API]
      IDP[Selected identity provider]
      DB[(Selected database)]
      Store[Selected file storage]
      Obs[Selected monitoring/observability]
      FE --> API
      API --> IDP
      API --> DB
      API --> Store
      API --> Obs
    end
    UI -. replace mock adapters after approval .-> FE
```

## 4. Public and private authentication routing

```mermaid
flowchart TD
    A[Open common homepage] --> B{Choose public sign-in}
    B -->|Student Sign In| S[Student sign-in / create account]
    B -->|Professor Sign In| P[Shared Professor sign-in]
    S --> SV{Student credentials valid and active?}
    SV -->|No| X[Show validation/authentication error]
    SV -->|Yes| SD[Student dashboard]
    P --> PV{Account role and status}
    PV -->|Principal active| PD[Principal dashboard]
    PV -->|Professor active| FD[Professor dashboard]
    PV -->|No active account| PX[Show sign-in or onboarding guidance]
    M[Private Main Admin route] --> MV{Demo Main Admin valid?}
    MV -->|No| X
    MV -->|Yes| MD[Main Admin dashboard]
```

## 5. Role and permission decision architecture

```mermaid
flowchart TD
    A[User invokes protected action] --> B[Resolve authenticated mock account]
    B --> C{Account active?}
    C -->|No| D[Deny action]
    C -->|Yes| E[Resolve stored role]
    E --> F{Role permits action?}
    F -->|No| D
    F -->|Yes| G{Record/action constraints pass?}
    G -->|No| D
    G -->|Yes| H[Execute mock operation]
    H --> I[Update sample state and activity record]
```

The same checks must be implemented in trusted backend/API/data policies during production integration. Hiding a button is not sufficient.

## 6. Main Admin onboarding

```mermaid
flowchart TD
    A[Main Admin privately provisioned] --> B[Demo account available for prototype]
    B --> C[Main Admin provides Principal activation credential]
    C --> D[Principal opens Professor Sign In]
    D --> E[Enter activation credential]
    E --> F{Credential valid and unused?}
    F -->|No| G[Reject activation]
    F -->|Yes| H[Set personal password]
    H --> I[Activate Principal role]
    I --> J[Principal dashboard]
```

## 7. Professor invitation onboarding

```mermaid
flowchart TD
    A[Principal dashboard] --> B[Generate individual invitation]
    B --> C[Invitation status: Unused]
    C --> D[Share code with selected Professor]
    D --> E[Professor opens Professor Sign In]
    E --> F[Choose Create Account]
    F --> G[Enter name, official email, optional staff ID and code]
    G --> H{Code valid, unused and not expired/revoked?}
    H -->|No| I[Reject redemption]
    H -->|Yes| J[Create Professor account and set password]
    J --> K[Mark invitation Redeemed]
    K --> L[Professor dashboard]
```

## 8. Student onboarding

```mermaid
flowchart TD
    A[Common homepage] --> B[Student Sign In]
    B --> C[Create Account]
    C --> D[Enter name, registration number, course, email and password]
    D --> E{Required fields valid?}
    E -->|No| F[Show validation errors]
    F --> D
    E -->|Yes| G{Registration number already exists?}
    G -->|Yes| H[Reject duplicate]
    G -->|No| I[Create active Student demo account]
    I --> J[Student dashboard]
```

## 9. Student account management and deletion restriction

```mermaid
flowchart TD
    A[Staff opens student account] --> B{Actor role}
    B -->|Principal| P[View / Update / Deactivate / Permanently Delete]
    B -->|Professor| F[View / Update / Deactivate]
    B -->|Main Admin| M[Platform user management; no permanent student delete]
    B -->|Student| S[Own permitted profile actions only]
    P --> D{Permanent delete selected?}
    D -->|No| U[Apply permitted action]
    D -->|Yes| C[Show explicit confirmation and linked-record warning]
    C --> E{Principal confirms?}
    E -->|No| X[Cancel deletion]
    E -->|Yes| R[Prototype deletion simulation; retain linked history]
    F --> Z[Permanent deletion denied]
    M --> Z
```

## 10. Event and placement content workflow

```mermaid
flowchart TD
    A[Principal or Professor creates/edits content] --> B[Save as Draft]
    B --> C[Submit for review if ready]
    C --> D{Authorised publication decision}
    D -->|Needs correction| E[Return to submitter]
    E --> A
    D -->|Rejected| F[Remain unpublished]
    D -->|Approved| G[Publish approved content]
    B -. editing alone does not publish .-> H[Remain Draft]
```

The identity of the authorised reviewer and exact publication permissions are Open Decisions. The diagram intentionally does not assign an unapproved reviewer role.

## 11. Main Admin dashboard and simulated monitoring

```mermaid
flowchart TB
    MA[Main Admin private dashboard]
    MA --> O[Overview]
    MA --> U[User Management]
    MA --> R[Role Management]
    MA --> A[Analytics - simulated]
    MA --> S[System Monitoring - simulated]
    MA --> E[Error Logs - simulated]
    MA --> L[Activity / Audit Logs - sample]
    MA --> P[Platform Settings]
    A --> M1[Users, accounts, invitations, events and usage]
    S --> M2[Sample status indicators and failed operations]
    E --> M3[Dummy application errors]
    L --> M4[Sample account and administrative actions]
```

## 12. Existing event and placement discovery flows

```mermaid
flowchart TD
    A[Student dashboard] --> B[Events / Calendar]
    B --> C[Search and combined filters]
    C --> D[Approved event records]
    D --> E[Event details]
    E --> F[Individual or team event registration]
    F --> G[Pending registration]
    G --> H{Student cancels while Pending?}
    H -->|Yes| I[Confirm and cancel]
    H -->|No| J[Await permitted event manager decision]
    J --> K[Selected / Not selected]
```

```mermaid
flowchart TD
    A[Student opens placements] --> B{Eligible under approved rule?}
    B -->|No| C[Show eligibility message; no placement records]
    B -->|Yes| D[Search/filter approved placement information]
    D --> E[Placement details and updates]
```

The inherited semester 5/6 rule remains provisional until the eligibility source and policy are approved.

## 13. Main Admin role functionality monitoring

```mermaid
flowchart TD
    A[Main Admin dashboard] --> B{Select monitored role}
    B -->|Principal| P[Activation, invitations, student-account functions, errors]
    B -->|Professors| F[Event/placement management, student-account functions, errors]
    B -->|Students| S[Registration/login, event discovery/registration, status, access errors]
    P --> O[Show evidence-backed operational status and unresolved issues]
    F --> O
    S --> O
    O --> R[Monitoring view only; no role impersonation or routine actions]
```

## 14. AI assistance and announcement data flow

```mermaid
flowchart TD
    U[Visitor or authenticated user] --> Q{Requested feature}
    Q -->|AI Event Assistance| E[Read approved event/FAQ records]
    E --> V{Student-specific status requested?}
    V -->|No| EO[Return verified public event information]
    V -->|Yes| A[Authenticate and scope query to current student's records]
    A --> ER[Return own registration status only]
    Q -->|AI Placement Drive Assistance| P[Read approved placement records]
    P --> PO[Return verified drive facts plus clearly separated preparation guidance]
    Q -->|AI Announcement| N[Read approved events, placements and event results]
    N --> D[Deduplicate, expire, prioritise and link source records]
    D --> T[Render written three-category ticker]
```

## 15. Student registration and event-result data integrity

```mermaid
erDiagram
    USER_ACCOUNT ||--|| STUDENT_PROFILE : owns
    STUDENT_PROFILE ||--o{ EVENT_REGISTRATION : registers
    EVENT ||--o{ EVENT_REGISTRATION : receives
    EVENT ||--o{ EVENT_FAQ : has
    EVENT ||--o{ EVENT_RESULT : has
    EVENT_RESULT }o--o| STUDENT_PROFILE : identifies
    TEAM_REGISTRATION ||--o{ EVENT_RESULT : may_receive
    EVENT_RESULT ||--o{ ANNOUNCEMENT : may_generate
```

A student profile is created once. Each event registration is a separate row referencing that student and the event. Event-result records are separate and are the only source for finalist/winner announcements. Deactivation/deletion does not cascade-delete historical registrations/results.

## 16. Placement and announcement display flow

```mermaid
flowchart TD
    A[Approved placement records] --> B[Render concise drive details]
    B --> C[Query verified hiring-company and logo records]
    C --> D[Show up to five verified logos at bottom of existing placement section]
    E[Approved event/placement/result records] --> F[Build dynamic announcement items]
    F --> G[Filter expired/duplicate items and prioritise]
    G --> H[Fixed headings; continuous right-to-left text ticker]
```

## 17. Architecture principles

- One college context; no branch or multi-college architecture.
- Four roles only.
- Public authentication has exactly two entry options.
- Main Admin private route is not a third public sign-in option.
- Role and action checks occur at operation level.
- Invitation redemption must be single-use.
- Student registration number must be unique.
- Deactivation retains the account record.
- Principal-only permanent deletion must not cascade-delete linked historical data without an approved retention policy.
- Editing and publishing are separate actions.
- Simulated monitoring is not production observability.
- Exactly three AI features; all factual outputs are grounded in approved records.
- Event registration and event-result records are distinct; attendance is not inferred.
- Company logos and hiring associations require verification before display.
- Production backend, identity provider, database, storage and hosting are future decisions.
