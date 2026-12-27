# KLE Connect — Product Requirements Document (PRD)

| Document control | Value |
|---|---|
| Document ID | KLE-PRD-001 |
| Version | 4.0 |
| Status | Finalized product requirements baseline |
| Revision date | 27 December 2026 |
| Project | KLE Connect |

## 1. Purpose

Define the product behaviour for KLE Connect, a single-college website centralising technical events, cultural events and placement-drive information. The current deliverable is a functional prototype using realistic dummy data and mock authentication. Production backend, authentication and database integration are later-stage work.

## 2. Product objectives

1. Give all visitors and users one common homepage and consistent website structure.
2. Offer exactly two public sign-in options: Student Sign In and Professor Sign In.
3. Resolve Principal versus Professor after authentication through the shared Professor Sign In page.
4. Provide private Main Admin access without public Main Admin registration.
5. Control onboarding through Principal activation and individual Professor invitations.
6. Provide role-specific dashboards and enforce role permissions on every protected action.
7. Enable student account creation using a unique college registration number.
8. Preserve approved event, registration, calendar and placement discovery functionality.
9. Give Main Admin simulated analytics, application activity, error and system-monitoring views.
10. Clearly separate prototype simulation from future production services.
11. Provide exactly three scoped AI features for event assistance, placement assistance and written announcements.
12. Give Main Admin operational visibility across role-owned functionality without taking over routine role operations.
13. Preserve one student account per student and separately store event registrations and event results.

## 3. Scope and fixed constraints

### 3.1 In scope

- One college only; all users belong to the same college context.
- Exactly four roles: Main Admin, Principal, Professor, Student.
- Common public homepage, public content pages and shared website structure.
- Student Sign In and Professor Sign In as the only public sign-in options.
- Private Main Admin access route.
- Main Admin and Principal onboarding; individual Professor invitation onboarding; independent Student registration.
- Role-specific dashboards and role/action-level access checks.
- Student account view/update/deactivate and Principal-only permanent deletion.
- Event and placement information management.
- Event discovery, event details, event calendar, individual/team event registration and permitted registration management.
- Main Admin Overview, User Management, Role Management, Analytics, System Monitoring, Error Logs, Activity/Audit Logs and Platform Settings.
- Main Admin role dropdown for Principal, Professors and Students, showing functionality and operational status.
- Exactly three AI features: AI Event Assistance, AI Placement Drive Assistance and AI Announcement.
- Dummy analytics, usage, errors, failed operations and audit/activity records.
- Responsive frontend prototype with mock state and sample records.

- Concise placement drive information and a verified top-five hiring-company logo carousel at the bottom of the placement section.
- Dynamic written AI Announcement ticker populated from approved event, placement and result records.

### 3.2 Out of scope

Multi-college support, branches, branch-based permissions, public Main Admin signup, a separate Principal sign-in page, shared Professor invitation codes, job application submission, payment processing, attendance tracking, certificate management, social networking, WhatsApp integration and real production backend/database integration.

## 4. Roles and authority

There are exactly four roles. Role labels are fixed and must be used consistently.

| Role | Authority and responsibilities | Explicit restrictions |
|---|---|---|
| Main Admin | Private platform administration; manage users, roles/permissions, settings, analytics, simulated system health, errors, failed operations, invitation monitoring and audit/activity records | Cannot permanently delete student accounts |
| Principal | Higher privileges than Professor; generate individual Professor invitations; authorise selected Professors; view/manage Professor accounts; view/update/deactivate/permanently delete student accounts; manage permitted event and placement information | No additional Principal-specific responsibilities unless approved |
| Professor | Activate through Principal's single-use invitation; add/edit events and placement information; view/manage permitted student information; update/deactivate student accounts; view relevant activities | Cannot permanently delete student accounts; editing does not imply publishing authority |
| Student | Create account, sign in, view events and placement information where eligible, view profile and use permitted student features | No access to staff/admin dashboards or protected staff actions |

### 4.1 Role resolution

The user does not select their own role as proof of authority. After successful mock authentication, the application resolves the role from the dummy account record and routes to the matching dashboard. In production, role resolution must come from trusted backend identity/role records.

## 5. Common website and authentication

### 5.1 Common homepage

- All visitors and authenticated roles use the same public homepage and website structure.
- The homepage may display public event/placement discovery content approved for public display; private records remain protected.
- Shared navigation must not expose protected actions to unauthorised users.
- A signed-in user receives role-aware dashboard navigation without changing the underlying public website structure.

### 5.2 Public sign-in options

Exactly two public sign-in options are displayed:
1. **Student Sign In**
2. **Professor Sign In**

Principal uses Professor Sign In. After authentication, the role record routes Principal to the Principal dashboard and Professor to the Professor dashboard. Do not create a separate Principal sign-in page or button.

### 5.3 Main Admin access

- Main Admin uses a private administrative route, not linked as a third public sign-in option.
- No public Main Admin signup or registration exists.
- A demonstration Main Admin account is provided for prototype testing.
- The private route name is an **Open Decision**; a provisional route may be used in the prototype but must not be advertised publicly.
- Private route obscurity is not a production security control. Production access must require strong authentication and server-side authorisation.

## 6. Functional requirements

### 6.1 Authentication and account onboarding

| ID | Requirement |
|---|---|
| AUTH-001 | The public homepage shall expose only Student Sign In and Professor Sign In. |
| AUTH-002 | Principal and Professor shall use the same Professor Sign In page. |
| AUTH-003 | Successful authentication shall resolve the stored role and route to the correct dashboard. |
| AUTH-004 | Main Admin access shall use a private route and shall not have public signup. |
| AUTH-005 | The prototype shall simulate authentication using clearly labelled dummy accounts and shall not claim production security. |
| ONB-001 | Main Admin shall be privately provisioned; no public registration flow shall exist. |
| ONB-002 | Main Admin shall provide the Principal with a special activation credential. |
| ONB-003 | Principal shall activate through Professor Sign In, validate the activation credential, set a personal password and receive the Principal role. |
| ONB-004 | Principal shall generate a unique individual invitation code for each Professor. |
| ONB-005 | Each Professor invitation shall be single-use and associated with no more than one Professor account. |
| ONB-006 | Professor account creation shall collect full name, official email, optional staff ID and invitation code. |
| ONB-007 | A valid Professor invitation shall permit password creation and activation with the Professor role. |
| ONB-008 | Student account registration shall collect full name, unique college registration number, course, email and password. |
| ONB-009 | Duplicate student registration numbers shall be rejected. |
| ONB-010 | Student account registration shall remain separate from event registration. |

### 6.2 Invitation lifecycle

Invitation statuses are exactly:
- **Unused** — generated and available for redemption.
- **Redeemed** — successfully used to activate one Professor account.
- **Expired** — past its configured expiry and no longer redeemable.
- **Revoked** — invalidated by an authorised Principal action.

A redeemed, expired or revoked code cannot activate another account. The prototype must demonstrate all four statuses. Expiry duration and reissue policy are Open Decisions.

### 6.3 Student profile and account management

Student registration fields:

| Field | Requirement |
|---|---|
| Full name | Required |
| College registration number | Required and unique |
| Course | Required |
| Email | Required |
| Password | Required; dummy-only in prototype |

Account actions and permissions:

| Action | Main Admin | Principal | Professor | Student |
|---|---:|---:|---:|---:|
| View student account | Yes* | Yes | Yes | Own account |
| Update student account | Yes* | Yes | Yes | Permitted own profile fields |
| Deactivate student account | Yes* | Yes | Yes | No |
| Permanently delete student account | **No** | **Yes** | **No** | **No** |

`*` Main Admin platform-wide account management is required, except permanent student deletion. The exact Main Admin student update/deactivation scope is an Open Decision if stakeholders intend a narrower interpretation.

- Deactivation prevents sign-in and protected access while preserving the account record in the prototype.
- Permanent deletion is available only to Principal and requires an explicit confirmation step.
- The prototype must not silently delete historical event registrations or linked records.
- The impact of permanent deletion on historical registrations, audit records and other linked records is an Open Decision requiring a retention policy.
- Professor may view, update and deactivate student accounts but cannot permanently delete them.

### 6.4 Events

Preserve the existing event functionality:
- Categories: Technical and Cultural.
- Event listing, details, poster, date/time, venue, description, eligibility/participation instructions and approved contact information.
- Search and combined filters.
- Event calendar.
- Student view of approved/published event information.
- Event creation and editing by Principal and Professor within permitted capabilities.
- Draft, submission/review and publication states remain separate. Editing alone must not publish content.
- Exact reviewer and publication authority remain Open Decisions.

### 6.5 Event registration

Student account registration and event registration are separate. Preserve these existing event-registration requirements unless stakeholders revise them:
- Individual registration and team registration.
- Students may register for multiple events.
- Registration states: Pending, Selected, Not Selected and Cancelled.
- Student cancellation is allowed only while Pending and requires confirmation.
- Principal/Professor may manage permitted registrations according to the final approved event-management scope.
- Team membership visibility is restricted to permitted users.
- Team size, identity and consent rules remain Open Decisions.
- No job application submission is included.

### 6.6 Placement information

The placement section must remain concise and useful; do not redesign the whole placement page or expand it into a job portal.

Each placement card/detail view shall show, where verified and available:
- Company name and genuine company logo asset.
- Job role.
- Required skills.
- Eligibility criteria.
- Recruitment date or application deadline.
- Application information or an approved external application link.

Principal and Professor may add/edit placement information within their permitted capabilities. Students view published/approved placement information subject to the inherited eligibility rule. The semester 5/6 restriction remains provisional until the authoritative academic data source and final policy are approved. Editing is not publishing. Do not invent salary, vacancies, company identity, recruitment dates, hiring partnerships or application links.

At the bottom of the existing placement section, show a responsive horizontal moving carousel of up to five companies with verified hiring activity through the college. Use genuine logos only when verified assets are available. If fewer than five companies can be verified, show only the verified set; do not fill gaps with invented names or logos. The movement may take visual inspiration from the AI Announcement ticker, but the placement page layout and existing design remain otherwise unchanged. No in-platform job application submission.

### 6.7 Main Admin dashboard

The Main Admin dashboard shall contain exactly these primary sections:
1. Overview
2. User Management
3. Role Management
4. Analytics
5. System Monitoring
6. Error Logs
7. Activity / Audit Logs
8. Platform Settings

Do not add unrelated administrative modules.

Responsibilities:
- Manage platform-level user and role configuration within explicitly approved permissions; Main Admin must not automatically inherit routine Principal or Professor operational actions.
- Manage platform settings.
- Monitor analytics and website usage.
- Monitor role-owned functionality, invitation operations, simulated website functionality and system health.
- View simulated application errors and failed operations.
- View important account-management and administrative activities.

**Role-based dropdown:** provide exactly three options: Principal, Professors and Students. Selecting one displays that role’s functions and operational status. It is a monitoring/visibility tool, not an impersonation or routine action console.

| Selected role | Functionality/status to display |
|---|---|
| Principal | Account activation status; Professor invitation functionality; student account-management functionality; errors and failed operations |
| Professors | Event creation/editing; placement information management; student account-management functionality; errors and failed operations |
| Students | Account registration and login; event discovery and registration; registration status; access and functionality errors |

Show status using available evidence only (for example, Working, Issue Detected, Unavailable, Not Yet Connected or No Recent Activity). Do not claim a function is working solely because a screen exists. Main Admin must not execute Principal/Professor actions through this dropdown unless a separate permission is explicitly approved.

### 6.8 Principal dashboard

Principal capabilities:
- Generate and monitor individual Professor invitation codes.
- Authorise selected Professors through the invitation process.
- View/manage Professor accounts.
- View/update/deactivate/permanently delete student accounts.
- Manage permitted event and placement information.
- No other Principal-specific features are assumed.

### 6.9 Professor dashboard

Professor capabilities:
- View dashboard and relevant activity.
- Add/edit event information and upload posters/details.
- Add/edit placement information.
- View/manage permitted student information.
- Update/deactivate student accounts.
- No permanent student deletion.
- Publishing remains a separate permission/workflow and is not inferred from edit access.

### 6.10 Student dashboard

Student capabilities:
- View events, event details and placement information where eligible.
- View profile.
- Access permitted student features, including existing event registration flows.
- No access to Professor, Principal or Main Admin dashboards or protected actions.

## 7. Analytics and monitoring requirements

The Main Admin dashboard shall display useful numerical analytics. Prototype values are simulated and must be labelled Sample Data / Simulated.

Required metrics:
- Total registered students.
- Total Professor accounts and Principal accounts.
- Total published events.
- Technical and Cultural event counts/statistics.
- Total event registrations (not attendance).
- Most participated event category, calculated from registration counts.
- Total placement drives.
- Most viewed events, only where event-view tracking data exists; otherwise show “Not available — view tracking not connected”.
- Platform usage statistics.
- Active/deactivated accounts, new accounts and invitation usage.

**Registration vs attendance:** event registration count is not attendance. Do not label registrations as participants who attended. No attendance analytics may be shown unless a separately approved attendance record exists.

The monitoring/error area must cover failed login attempts, account activation failures, event creation/update errors, placement information errors, event registration failures, permission-related errors, AI feature failures, and database/application errors when those sources exist. For each issue show affected role, affected functionality, error description, date/time, severity and current status. Provide an unresolved-issues view/filter. Prototype issue records are simulated; database/infrastructure errors must be marked Not Connected or Sample Data unless genuinely connected in a later stage.

Useful filters shall include date range, role, severity, status and functionality where relevant.

**Simulation boundary:** These are sample records and computed demo values only. They are not live analytics, actual server errors, production logs, infrastructure telemetry or verified system-health measurements. Production monitoring requirements will be designed later.

## 8. AI feature requirements

KLE Connect shall contain **exactly three AI features**. Do not add chatbots, recommendation engines, voice assistants or other AI features beyond the three defined below.

### 8.1 AI Event Assistance

Purpose: a student-facing digital event assistant. It answers questions about Technical/Cultural events, competitions, hackathons, dates/timings/venues, organising college details as present in approved records, individual/team requirements, eligibility, registration procedures/deadlines, FAQs and the authenticated student’s own registration status.

When recommending an event, use this structure:

| Field | Required output |
|---|---|
| Event Name | Verified event name |
| Category | Technical or Cultural |
| Organising College | Only the value stored in the approved event record; do not infer an external college |
| Date & Time | Approved event date/time |
| Venue | Approved venue |
| Eligibility | Approved criteria |
| Registration Deadline | Approved deadline, or state unavailable |
| Registration Link | Approved KLE Connect or external link, or state unavailable |

Registration statuses: Pending, Selected, Not Selected, Cancelled. The assistant must not fabricate data or infer a successful registration. Public visitors may browse public homepage and event details without signing in. Registration and student-specific status require authentication. Status lookup must be restricted to the authenticated student’s own authorised registration records. Never expose another student’s personal data. Registration creation/cancellation requires an authorised action and explicit student confirmation; the assistant cannot silently change records. Stay within event scope.

### 8.2 AI Placement Drive Assistance

Purpose: explain approved placement drives and provide practical preparation guidance. It may answer about available drives, company information, job roles, eligibility, technical/non-technical skills, recruitment procedures and preparation.

For preparation questions, structure answers as: (1) explain the concept, (2) give a practical example, (3) suggest how to prepare, and (4) provide practice questions when appropriate. Use professional, encouraging, career-focused, realistic and easy-to-understand English.

Retrieve placement facts only from approved KLE Connect records. Never guarantee placement, selection or a job offer; invent salaries, vacancies, company details or recruitment dates; expose confidential placement data or another student’s records; or submit applications/student information without an authorised action and explicit confirmation. Preparation guidance may use general knowledge, but it must be clearly separated from verified KLE Connect drive facts.

### 8.3 AI Announcement

Purpose: a written public-information ticker with exactly three categories:
- **Upcoming Events:** upcoming Technical/Cultural events, hackathons and competitions.
- **Important Updates:** registration/submission deadlines, important event updates and placement-drive announcements.
- **Winners and Achievements:** approved finalist/winner results, including first, second and third positions where those results exist.

Use approved database records only. Do not invent winner names, positions, event data or dates. Retrieve winner positions from event-result records. Generate ticker content dynamically; do not hardcode announcement text. Remove duplicates, expired items and irrelevant items; do not show expired events as upcoming. Prioritise urgent and upcoming information, include important dates/actions and link to the relevant event, placement or achievement page.

Fixed ticker headings: **TYPE | EVENT / UPDATE | DATE / TIME | STATUS**. Keep headings stationary while announcement rows move continuously right-to-left. Separate items with visible spacing or LED-style separators. Responsive desktop/mobile behaviour; no voice or audio. Pause on hover; consistent speed; seamless movement; no flicker or sudden jumps. Use dark matte bezel `#120606`, deep-red screen `#2a0303`, bright-red LED text `#ff2a1f`, monospace/pixel-style typography, layered red glow and subtle radial dot-matrix background. Preserve the existing KLE Connect design outside this ticker.

At least two realistic sample announcements per category are required in the prototype, clearly labelled sample data and linked to matching sample records. The fixture set shall include: two upcoming event items (for example, a sample Technical workshop and a sample Cultural competition); two important updates (for example, a sample registration deadline and a sample placement-drive update); and two winner/achievement items linked to approved demo event-result records. Winner names and positions must be read from those demo result records rather than invented in ticker text. Authorised users may add, edit and remove announcements; the authorised roles and relationship to the existing publishing approval workflow remain an Open Decision. Do not create an additional announcement-management role.

## 9. Student registration, event registration and results data

Each student has one unique Student account/profile. Creating an event registration creates a separate registration record linked to the existing student and event; it must never create a duplicate student account. Registration history is retrievable per student and event. Status values remain Pending, Selected, Not Selected and Cancelled. Finalist/winner results are separate event-result records linked to the corresponding event, with student/team reference, result/position, approval state and timestamps. First/second/third positions are read from approved result records. Deactivation or permanent deletion of an account must not delete historical event-registration records or event-result history. The exact retained identity/anonymisation treatment after permanent deletion is an Open Decision.

## 10. Role-permission matrix

Legend: **A** = allowed; **L** = limited/own or permitted records; **N** = not allowed; **O** = Open Decision.

| Capability | Main Admin | Principal | Professor | Student |
|---|---:|---:|---:|---:|
| Public homepage | A | A | A | A |
| Student dashboard | N* | N* | N* | A |
| Professor dashboard | N* | N* | A | N |
| Principal dashboard | N* | A | N | N |
| Main Admin dashboard | A | N | N | N |
| Student self-registration | N | N | N | A |
| Principal activation | Provision credential | A | N | N |
| Professor invitation generation | Monitor/manage platform records | A | N | N |
| Professor invitation redemption | N | N | A | N |
| View/update Professor account | A | A | L | N |
| View student account | A | A | A | L |
| Update student account | A* | A | A | L |
| Deactivate student account | A* | A | A | N |
| Permanently delete student account | **N** | **A** | **N** | **N** |
| Add/edit event information | O | A | A | N |
| Publish/approve event | O | O | O | N |
| Add/edit placement information | O | A | A | N |
| Publish/approve placement | O | O | O | N |
| View event information | A | A | A | A |
| View placement information | A | A | A | Eligibility-dependent |
| AI Event Assistance — public event information | A | A | A | A |
| AI Event Assistance — own registration status | N | N | N | L |
| AI Placement Drive Assistance | N | N | N | A |
| AI Announcement ticker display | A | A | A | A |
| AI Announcement add/edit/remove | O | O | O | N |
| Analytics and system monitoring | A | N | N | N |
| Error and activity/audit logs | A | Relevant activities only | Relevant activities only | Own permitted activity only |
| Platform settings | A | N | N | N |

`O` means not confirmed; AI Announcement management authority is also not confirmed. Public event assistance returns only public records; student-specific status is Student-own-record only. AI Placement Drive Assistance is student-facing. No Main Admin event/placement content-editing permission is added without approval. Main Admin cannot permanently delete student accounts. Dashboard access is role-specific; `N*` means no access to that role's private dashboard.

## 11. Prototype demonstration data

Provide clearly labelled dummy records for:
- One Main Admin, one Principal, multiple Professors and multiple Students.
- A sign-in demonstration account for each of the four roles.
- A Principal activation credential and an activated Principal demo account.
- Professor invitation codes covering Unused, Redeemed, Expired and Revoked.
- Student accounts including active and deactivated records, plus a duplicate registration-number test case.
- Events, posters, placements and registration examples.
- Simulated analytics, usage, failed login, application error, failed operation and audit/activity records.

The prototype configuration shall include these illustrative credentials so every role can be tested:

| Role / purpose | Demo identity or credential | Demo password |
|---|---|---|
| Main Admin | `admin.demo@kleconnect.test` | `DemoOnly!Admin2026` |
| Principal | `principal.demo@kleconnect.test` | `DemoOnly!Principal2026` |
| Professor | `professor.demo@kleconnect.test` | `DemoOnly!Professor2026` |
| Student | `student.demo@kleconnect.test` | `DemoOnly!Student2026` |
| Principal first-time activation | `PRINCIPAL-DEMO-ONLY-2026` | Set during activation |

These are illustrative prototype-only values. The implementation may substitute equivalent dummy values, but must provide a working demo account for every role and a separate Principal activation credential. All must be visibly labelled **DEMO ONLY — NOT PRODUCTION CREDENTIALS**. The `.test` identities are sample identifiers, not real college accounts. Never reuse these credentials in production.

## 12. Acceptance criteria

| ID | Acceptance criterion |
|---|---|
| AC-001 | Public homepage displays exactly Student Sign In and Professor Sign In. |
| AC-002 | Principal and Professor authenticate through the same page and route to their respective dashboards. |
| AC-003 | No public Main Admin signup or third public sign-in option exists. |
| AC-004 | Main Admin can enter through the private route using a demo account. |
| AC-005 | Principal activation requires the Main Admin-provided activation credential and password setup. |
| AC-006 | Principal can generate individual Professor invitation codes. |
| AC-007 | A Professor invitation can be redeemed once only; a second redemption fails. |
| AC-008 | Expired and revoked invitations cannot be redeemed. |
| AC-009 | Student registration requires all five specified fields and rejects duplicate registration numbers. |
| AC-010 | Role-based dashboard redirection is correct for all four roles. |
| AC-011 | Protected actions reject unauthorised roles even if a control is invoked directly. |
| AC-012 | Professor can view/update/deactivate student accounts but cannot permanently delete them. |
| AC-013 | Main Admin cannot permanently delete student accounts. |
| AC-014 | Principal can view/update/deactivate and permanently delete student accounts after confirmation. |
| AC-015 | Deactivated student cannot sign in or access protected features; account record remains. |
| AC-016 | Historical linked records are not silently removed by the prototype deletion action. |
| AC-017 | Event and placement editing does not automatically publish content. |
| AC-018 | Main Admin analytics and monitoring are labelled simulated/sample data. |
| AC-019 | The Main Admin dashboard includes all eight required sections. |
| AC-020 | Existing event discovery, registration and placement features that do not conflict remain available. |
| AC-021 | Main Admin role dropdown contains only Principal, Professors and Students and shows role functionality/status without granting routine role actions. |
| AC-022 | Analytics include required registration/event/placement metrics and never mislabel registrations as attendance. |
| AC-023 | Error monitoring includes role, functionality, description, date/time, severity and status, with unresolved issue review. |
| AC-024 | Exactly the three approved AI features exist; no additional AI feature is introduced. |
| AC-025 | AI Event Assistance uses approved event records and only returns the authenticated student’s own registration status. |
| AC-026 | AI Placement Drive Assistance uses approved placement records and does not guarantee outcomes or submit applications. |
| AC-027 | AI Announcement uses approved event, placement and result records, displays all three categories and the fixed headings, and does not show expired events as upcoming. |
| AC-028 | Prototype ticker contains at least two sample items per category and has the specified responsive LED visual behaviour. |
| AC-029 | Placement cards show the concise required fields; bottom logo carousel uses only verified company/logo assets and never fabricates a top-five list. |
| AC-030 | One student account can have multiple separate event-registration records; registration history is retrievable. |
| AC-031 | Event-result records are separate from registrations and winner positions are retrieved from approved result records. |
| AC-032 | Account deactivation/deletion does not delete historical event-registration records or event-result history. |

## 13. Open decisions

See the Master Index. No open decision may be silently converted into a confirmed permission or workflow.
