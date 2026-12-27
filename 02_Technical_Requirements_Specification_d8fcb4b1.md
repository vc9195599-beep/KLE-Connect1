# KLE Connect — Technical Requirements Specification (TRS)

| Document control | Value |
|---|---|
| Document ID | KLE-TRS-002 |
| Version | 4.0 |
| Status | Finalized technical requirements baseline; production choices open |
| Revision date | 27 December 2026 |

## 1. Purpose and technical boundary

This specification describes a functional frontend prototype using dummy data and mock authentication, plus the responsibilities that a later production backend must implement. It does not mandate a new framework or technology stack. The existing Google AI Studio project approach may continue.

**Current stage:** no real database, backend, production identity provider, persistent account store or production infrastructure monitoring is integrated. Do not claim mock controls are production security.

## 2. Fixed application constraints

- One college only; no college directory, multi-college routing, branch model or branch-based permissions.
- Exactly four roles: Main Admin, Principal, Professor, Student.
- Common homepage and shared website structure.
- Exactly two public sign-in options.
- Principal and Professor share Professor Sign In.
- Main Admin private route; no public Main Admin registration.
- Mock authentication and dummy records in this stage.
- Production authentication, backend and database integration are deferred.

## 3. Technology decision status

| Area | Current status |
|---|---|
| Frontend | Existing Google AI Studio project approach; preserve current stack where practical |
| Authentication | Mock only in prototype; production provider undecided |
| Backend/API | Not integrated; design and implementation later |
| Database | Not integrated; vendor-neutral logical model only |
| File storage | Poster upload simulated or local prototype behaviour; production provider undecided |
| Analytics/monitoring | Simulated sample data only |
| Notifications | Not required as a live integration in this stage; future decision |
| Diagrams | Mermaid |

Do not introduce Supabase or another provider as a confirmed choice. Do not unnecessarily replace the current technology stack.

## 4. Prototype functional requirements

### 4.1 Mock authentication and routing

- Provide Student Sign In and Professor Sign In as the only public sign-in options.
- Both Principal and Professor sign in through Professor Sign In.
- Resolve role from the selected dummy account record, not a freely selected role value.
- Route each authenticated role to its own dashboard.
- Main Admin uses a private route with a demonstration account; do not link it in public navigation.
- Mock authentication must be labelled as prototype-only and must not be described as secure production authentication.
- Deactivated accounts must be rejected by mock sign-in.
- Sign-out must clear the mock authenticated session and return to the public homepage/sign-in state.

### 4.2 Onboarding

- Main Admin demo account is pre-provisioned in sample data.
- Principal activation uses a special dummy activation credential provided by Main Admin.
- Principal activates from Professor Sign In, sets a demo password and receives Principal role.
- Principal creates one unique Professor invitation per intended Professor.
- Invitation statuses: Unused, Redeemed, Expired, Revoked.
- A redemption operation must atomically change an Unused invitation to Redeemed in mock application state and associate it with one Professor account.
- Reject duplicate redemption, expired code, revoked code, unknown code and already-redeemed code.
- Professor registration collects full name, official email, optional staff ID and invitation code.
- Student registration collects full name, unique college registration number, course, email and password.
- Reject duplicate registration numbers, including case/format-normalised duplicates if the prototype defines a normalisation rule. The exact normalisation rule is an Open Decision.

### 4.3 Role and action enforcement

- Centralise prototype permission checks in an application-level access-control layer.
- Every protected action must invoke a role/action check, including direct action handlers and state mutations.
- Do not rely only on conditional rendering, hidden buttons, disabled links or dashboard navigation.
- Verify both role and relevant record/action constraints.
- Reject unauthorised operations with a clear error state and do not mutate sample data.
- The prototype checks demonstrate intended behaviour only. Production enforcement must occur in trusted backend/API/data policies.

### 4.4 Student account lifecycle

- Support View, Update and Deactivate for authorised staff.
- Support Permanent Delete only for Principal.
- Main Admin and Professor must receive a denial for permanent student deletion, including direct action invocation.
- Deactivation sets account status to Deactivated and blocks authentication while retaining the record.
- Permanent deletion requires a confirmation step.
- The prototype must not cascade-delete event registrations, audit records or other linked records. Show a clear retention warning and leave linked records intact pending the approved retention policy.
- A production deletion/retention policy must be approved before backend implementation.

### 4.5 Content management

- Professor and Principal can add/edit permitted event and placement information.
- Content edit permission and publish/approve permission are separate capabilities.
- Saving or editing content must not automatically set Published.
- Keep Draft, Submitted/Under Review, Needs Correction, Approved/Published and Rejected states where compatible with the existing workflow.
- Exact reviewer and publishing permissions are Open Decisions; do not fabricate an approver role.

### 4.6 Main Admin monitoring views

Provide a role dropdown with exactly Principal, Professors and Students. Selecting a role displays its owned functionality and operational status. This is an observability view, not an impersonation mechanism or a grant of routine Principal/Professor permissions.

Display role-specific function areas:
- Principal: activation status, Professor invitation operations, student account-management function, errors and failed operations.
- Professors: event create/edit, placement management, student account management, errors and failed operations.
- Students: registration/login, event discovery/registration, registration status, access/functionality errors.

Show only evidence-backed operational states. A screen existing does not prove that its underlying operation works. Use states such as Working, Issue Detected, Unavailable, Not Yet Connected and No Recent Activity where appropriate.

Analytics must include registered student count, Professor/Principal counts, published events, Technical/Cultural statistics, event registration count, most participated category, placement drive count, most viewed events only if view tracking exists, and platform usage. Do not report registration counts as attendance.

Error monitoring covers failed logins, account activation, event create/update, placement updates, registration failures, permission errors, AI feature failures and database/application errors where those sources exist. Each issue record includes affected role, functionality, description, date/time, severity and status. Include an unresolved-issues filter/view. Mark prototype records as simulated; unconnected infrastructure sources must be Not Connected rather than fabricated.

Filters may include date range, role, severity, status and functionality. No actual infrastructure telemetry is available in this prototype.

## 5. Logical modules

1. Public homepage and navigation.
2. Authentication and session simulation.
3. Role resolution and dashboard routing.
4. Main Admin private access and administration.
5. Principal activation.
6. Professor invitation management and redemption.
7. Student self-registration and profile.
8. User account management and lifecycle.
9. Role/permission checks.
10. Technical and Cultural events.
11. Event registration and team registration.
12. Event calendar and search.
13. Placement information and eligibility display.
14. Review/publication workflow.
15. Simulated analytics and monitoring.
16. Simulated error and activity/audit logs.
17. Sample-data fixtures and prototype state adapter.

Do not create a separate multi-college, branch directory, Principal access-request approval or shared invitation module.

## 6. Future production responsibilities

When the later integration stage is approved, the backend must:
- Authenticate identities securely and support credential recovery, session management and appropriate protections.
- Resolve role and account status from trusted records.
- Enforce role and action permissions on every protected API operation.
- Enforce single-use invitation redemption transactionally, including expiry and revocation checks.
- Prevent duplicate student registration numbers with a database uniqueness constraint.
- Enforce deactivation and role-based access server-side.
- Restrict permanent student deletion to Principal only; implement an approved retention/soft-delete policy for linked records.
- Protect passwords using a vetted identity provider or secure password hashing; never store plaintext passwords.
- Enforce event/placement workflow state and publication permissions.
- Protect student profile, registration and placement data.
- Maintain audit records for account, role, invitation, content and administrative changes.
- Provide actual application/infrastructure monitoring only after observability services are selected and integrated.
- Define backups, recovery, retention, access logging and incident handling.

## 7. AI feature technical requirements

Exactly three AI features are permitted. Each feature must have a distinct scope and must not silently mutate protected data.

### 7.1 AI Event Assistance
- Accept natural-language questions within event discovery, participation and registration scope.
- Retrieve event details and FAQs only from approved/published event records and approved FAQ content.
- For recommendations, return Event Name, Category, Organising College, Date & Time, Venue, Eligibility, Registration Deadline and Registration Link. Missing fields must be labelled unavailable, not guessed.
- Public visitors may read public event information without authentication. Student registration/status operations require an authenticated student session.
- Registration-status queries must include authenticated student identity in the server-side query; do not accept arbitrary student IDs from the prompt as authority.
- Return only the requesting student’s authorised records. Do not expose other students’ personal information.
- Any registration create/cancel action must use the existing authorised registration operation and require explicit student confirmation. No success claim until backend/database confirmation exists.
- Allowed status values: Pending, Selected, Not Selected, Cancelled.

### 7.2 AI Placement Drive Assistance
- Retrieve company/drive facts only from approved/published placement records.
- Support drive, company, role, eligibility, technical/non-technical skill, procedure and preparation questions.
- For preparation responses, use: concept explanation, practical example, preparation steps, practice questions when appropriate.
- Separate general preparation guidance from database-verified KLE Connect facts.
- Never guarantee placement/selection/job offers, invent vacancies/salaries/dates/company details, expose confidential placement/student data, or submit applications/student information without authorised action and explicit confirmation.

### 7.3 AI Announcement
- Exactly three categories: Upcoming Events, Important Updates, Winners and Achievements.
- Retrieve from approved event, placement, deadline and event-result records; generate announcement rows dynamically.
- Filter out duplicate, expired and irrelevant items; do not classify expired events as upcoming.
- Prioritise urgent/upcoming items and provide a link to the relevant record.
- Fixed columns: TYPE, EVENT / UPDATE, DATE / TIME, STATUS.
- Ticker heading remains stationary; content scrolls continuously right-to-left, pauses on hover, loops seamlessly, maintains consistent speed and avoids flicker/jumps.
- Desktop/mobile responsive; text only, no audio.
- Visual tokens: bezel `#120606`, screen `#2a0303`, LED text `#ff2a1f`, monospace/pixel font, layered red glow and subtle dot-matrix background. Do not change the wider KLE visual identity.
- Prototype fixture must contain at least two sample records in each of the three categories, clearly marked sample-only.
- Add/edit/remove operations must call an authorised content-management action. The authorised roles and approval requirement remain Open Decisions.

## 8. Student, registration and result data integrity
- One Student account/profile per student, identified by a unique registration number.
- Every event registration is a separate record with its own registration ID, event ID, student ID, type, status and timestamps. Multiple registrations reference the same student account; registration must never create a duplicate account.
- Provide retrieval of registration history by authenticated student and permitted event manager.
- Store finalist/winner positions as event-result records linked to an event and student/team reference. AI Announcement reads only approved result records.
- Account deactivation or deletion must not cascade-delete historical event registrations or event-result records. Production retention/anonymisation policy remains an Open Decision.
- Attendance is distinct from registration. Do not implement or infer attendance tracking in this scope.

## 9. Quality requirements

| ID | Requirement |
|---|---|
| NFR-001 | Responsive layouts shall support desktop, tablet and mobile. |
| NFR-002 | Navigation and controls shall be keyboard-operable and labelled clearly. |
| NFR-003 | Forms shall provide field-level validation and preserve valid input after recoverable errors. |
| NFR-004 | Loading, empty, success, validation and error states shall be represented. |
| NFR-005 | Sample records and simulated monitoring must be visibly identified. |
| NFR-006 | No real student credentials or private student data shall be used in the prototype. |
| NFR-007 | Role and action checks shall be testable independently of UI visibility. |
| NFR-008 | The prototype shall not imply cross-device persistence unless a real backend is later connected and verified. |
| NFR-009 | Existing project visual identity and technology choices shall be preserved where possible. |
| NFR-010 | AI responses shall distinguish verified database facts from general preparation guidance and shall not fabricate missing values. |
| NFR-011 | AI student-specific data retrieval shall be authenticated, ownership-scoped and authorised server-side in production. |
| NFR-012 | Announcement ticker and placement logo strip shall remain responsive and accessible, with motion pause/alternative support where feasible. |
| NFR-013 | Registration counts and attendance counts shall remain distinct metrics. |

## 10. Prototype security caveat

A client-side mock permission layer is a demonstration mechanism, not a security boundary. Users may inspect or alter client state. Production protection requires trusted backend authorisation, secure identity, database policies, server-side validation and audit controls. No claim of production security is permitted at this stage.

## 11. Prototype test coverage

Include positive and negative tests for all four roles:
- Main Admin private route, demo authentication, public signup absence and role-management access.
- Principal activation and dashboard routing.
- Professor invitation creation, valid redemption, single-use rejection, expiry and revocation.
- Student registration, required fields and duplicate registration-number rejection.
- Correct role routing and protected-route denial.
- Student account view/update/deactivate/delete permissions for each role.
- Deactivation access prevention and Principal deletion confirmation/linked-record retention.
- Event and placement create/edit permissions and separate publishing gate.
- Analytics metrics, role-based monitoring dropdown, error records with all required fields, unresolved issue review and filters.
- Exactly three AI features; verify data grounding, role access, privacy, no unsupported claims and no unintended mutations.
- Announcement category coverage, two sample items per category, dynamic source retrieval, expiry/deduplication, fixed columns and ticker behaviour.
- Student one-account/multiple-registration integrity, result-record retrieval and historical record retention.
- Placement concise fields and verified company-logo carousel; no fabricated company data.
- Existing event discovery, event registration, team registration, cancellation and placement eligibility.

## 12. Future integration readiness

Keep mock data access behind replaceable data/service boundaries. Keep role/action identifiers stable and documented. Avoid embedding demo credentials, business rules or privileged keys in production-facing source. The later integration stage must separately approve the backend, identity provider, database, file storage, hosting, monitoring, retention and API contracts.
