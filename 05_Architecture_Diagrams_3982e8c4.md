# Architecture and Interaction Diagrams

| Document control | Value |
|---|---|
| Project | KLE Campus Events & Placement Platform |
| Document ID | KLE-ARCH-005 |
| Version | 2.0 |
| Status | Logical architecture; implementation decisions open |
| Notation | C4-inspired context/component views and Mermaid |

## 1. Purpose

Describe the current frontend-prototype boundary and the future production responsibilities. The diagrams are logical designs, not evidence of deployed services. Google AI Studio is the current frontend design/build environment; backend, authentication, database and storage remain undecided.

## 2. System context and roles

```mermaid
flowchart TB
    Visitor[Visitor]
    KLE[Verified KLE user]
    MainAdmin[Main Admin]
    Principal[Principal]
    Professor[Professor - pending/approved]
    Student[Student]
    Platform[KLE Campus Events & Placement Platform]
    Visitor -->|View introduction only| Platform
    KLE --> Platform
    MainAdmin -->|Platform-wide governance| Platform
    Principal -->|Approve Professors; manage college content and registrations| Platform
    Professor -->|After Principal approval: publish/manage assigned content| Platform
    Student -->|Discover approved events; register; eligible placement access| Platform
    Platform -->|Approved information only| Student
```

## 3. Delivery architecture: prototype and future production

```mermaid
flowchart TB
    subgraph PhaseA[Phase A - Current frontend prototype]
      User[Browser user]
      UI[Google AI Studio-generated responsive frontend]
      Sample[Clearly labelled sample data / mock state]
      User --> UI
      UI <--> Sample
    end
    subgraph PhaseB[Phase B/C - Future production; choices open]
      FE[Frontend application]
      API[Backend API and business rules]
      IDP[KLE-approved identity provider]
      DB[(Database - vendor not selected)]
      FILES[Private file storage]
      NOTIFY[Notification provider]
      AI[Optional AI extraction / assistants]
      FE --> API
      API --> IDP
      API --> DB
      API --> FILES
      API --> NOTIFY
      API --> AI
    end
    UI -. replace mock adapter after approval .-> FE
```

## 4. Role and authorisation architecture

```mermaid
flowchart TD
    A[Sign in / request access] --> B{KLE identity verified?}
    B -->|No| X[Block protected access]
    B -->|Yes| C[Resolve role and college scope]
    C --> D{Role}
    D -->|Main Admin| MA[Platform-wide administration]
    D -->|Principal| P[College-level dashboard]
    D -->|Professor applicant| R[Professor access request]
    R --> S{Principal decision}
    S -->|Pending or rejected| T[No publisher permissions]
    S -->|Approved| PR[Professor dashboard with assigned scope]
    D -->|Student| ST[Student dashboard]
    ST --> E{Semester 5 or 6?}
    E -->|Yes| PLC[Events + placement access]
    E -->|No| EVT[Events access; placement records hidden]
```

## 5. Event publication and approval

```mermaid
flowchart TD
    A[Principal or approved Professor] --> B[Create/edit event draft]
    B --> C[Validate fields and poster]
    C --> D[Submit for review]
    D --> E{Authorised reviewer}
    E -->|Needs correction| F[Return with reason]
    F --> B
    E -->|Reject| G[Rejected; not visible to students]
    E -->|Approve| H[Approved / publish]
    H --> I[Visible in approved event catalogue and calendar]
    H --> J[Search index and notifications updated]
```

The Principal is the required approver for Professor access. The per-event publication delegation rule is still an Open Decision; until it is confirmed, keep event submissions behind a review gate.

## 6. Student event discovery and registration

```mermaid
flowchart TD
    A[Student dashboard] --> B[Events listing or calendar]
    B --> C[Search / category / branch / date filters]
    C --> D[Approved event cards]
    D --> E[View event details]
    E --> F{Register?}
    F -->|No| G[Return to listing/calendar]
    F -->|Yes| H[Individual or team registration form]
    H --> I[Validate and submit]
    I --> J[Registration success card]
    J --> K[Pending status]
    K --> L{Student cancels?}
    L -->|Yes, while Pending| M[Confirm cancellation]
    M --> N[Cancelled]
    L -->|No| O[Await authorised shortlisting]
    O --> P[Selected / Not selected]
```

## 7. Registration management and shortlisting

```mermaid
flowchart TD
    A[Principal / authorised Professor dashboard] --> B[Select event in authorised scope]
    B --> C[View individual and team registrations]
    C --> D[Review eligibility and submitted details]
    D --> E{Selection decision}
    E -->|Pending| F[Keep Pending]
    E -->|Selected| G[Update Selected]
    E -->|Not selected| H[Update Not selected]
    G --> I[Audit status change and notify]
    H --> I
    F --> J[No final decision yet]
```

## 8. Placement eligibility and publication

```mermaid
flowchart TD
    A[Student opens dashboard] --> B[Verify KLE identity and academic profile]
    B --> C{Semester 5 or 6?}
    C -->|No| D[Show eligibility message; no placement data returned]
    C -->|Yes| E[Placement listing]
    E --> F[Search company/job role and apply filters]
    F --> G[Approved placement cards]
    G --> H[Placement details and updates]
    P[Authorised placement publisher] --> Q[Create draft]
    Q --> R[Submit for review]
    R --> S{Reviewer decision}
    S -->|Correction/reject| Q
    S -->|Approve| T[Publish approved placement information]
    T --> E
```

## 9. Placement data privacy

```mermaid
flowchart LR
    A[Placement result source] --> B[College authorisation check]
    B --> C{Named outcome approved and student consent?}
    C -->|No| D[Aggregate / anonymise]
    C -->|Yes| E[Restricted named outcome record]
    D --> F[Eligible student view]
    E --> G[Authorised restricted view only]
```

## 10. Search and filter architecture

```mermaid
flowchart TD
    A[User selects category/search/filter values] --> B[Resolve user access and scope]
    B --> C[Build permitted query]
    C --> D[Search approved/published records only]
    D --> E[Apply all active filters together]
    E --> F{Matches found?}
    F -->|Yes| G[Render matching cards/calendar results]
    F -->|No| H[Empty state and Clear Filters]
```

## 11. Architecture principles

- The browser is not a trusted security boundary.
- Frontend sample data is not a production database.
- Backend and database provider are not selected.
- Supabase may be evaluated later; it is not assumed.
- Role, college and semester checks must be server-side in production.
- Only approved content is returned to student discovery.
- Registration and shortlisting are separate protected workflows.
- Main Admin has full platform-wide management authority across colleges, users, events, registrations/shortlisting and placement content; Principal has college-level authority. Keep the roles distinct.
- AI extraction creates drafts only; human approval is mandatory.
- Optional AI and notification failures must not disable core browsing.

## 12. Summary

The current stage is a responsive frontend prototype using sample data. The future production design adds verified KLE identity, role and scope enforcement, database persistence, event registration, shortlisting and semester-gated placement access. Final vendors and deployment topology remain open.
