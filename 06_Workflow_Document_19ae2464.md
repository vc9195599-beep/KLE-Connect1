# KLE Connect — User Journey and Workflow Document

| Document control | Value |
|---|---|
| Document ID | KLE-WF-006 |
| Version | 4.0 |
| Status | Revised prototype workflows |
| Revision date | 27 December 2026 |

## 1. Purpose

Describe the workflows for the single-college KLE Connect prototype. All current workflows use dummy records and mock authentication. Production persistence, identity and backend enforcement are later-stage work.

## 2. Roles

- **Main Admin:** privately provisioned platform administrator; manages users, roles, settings and simulated monitoring.
- **Principal:** activated using a credential from Main Admin; generates individual Professor invitations and manages permitted accounts/content.
- **Professor:** activated using an individual single-use invitation from Principal; manages permitted event, placement and student information.
- **Student:** independently registers using a unique college registration number and uses permitted student features.

## 3. Common homepage and sign-in

1. Visitor opens the common KLE Connect homepage.
2. Homepage presents exactly two public sign-in options: Student Sign In and Professor Sign In.
3. Student chooses Student Sign In.
4. Principal or Professor chooses the same Professor Sign In page.
5. Main Admin uses a private route that is not exposed as a third public option.
6. After mock authentication, the application resolves the account role and routes to the matching dashboard.
7. Inactive/deactivated or invalid accounts are denied access.

```mermaid
flowchart TD
    A[Open common homepage] --> B{Public sign-in option}
    B -->|Student Sign In| C[Student sign-in]
    B -->|Professor Sign In| D[Shared Professor sign-in]
    C --> E{Active Student account valid?}
    E -->|Yes| F[Student dashboard]
    E -->|No| X[Show error / registration guidance]
    D --> G{Resolved role}
    G -->|Principal| H[Principal dashboard]
    G -->|Professor| I[Professor dashboard]
    G -->|No active account| J[Show onboarding guidance]
    M[Private Main Admin route] --> N{Main Admin demo account valid?}
    N -->|Yes| O[Main Admin dashboard]
    N -->|No| X
```

## 4. Main Admin onboarding

1. Main Admin account is privately provisioned; public signup does not exist.
2. Prototype includes a demonstration Main Admin account with dummy credentials.
3. Main Admin accesses the private administrative route.
4. Main Admin provides a special Principal activation credential.
5. Credential delivery and expiry are not finalised; prototype uses a clearly labelled dummy credential.
6. Main Admin has no public registration form.

```mermaid
flowchart TD
    A[Private Main Admin provisioning] --> B[Demo account loaded]
    B --> C[Main Admin accesses private route]
    C --> D[Main Admin provides Principal activation credential]
```

## 5. Principal activation

1. Main Admin privately provides the special activation credential to the selected Principal.
2. Principal opens the shared Professor Sign In page.
3. Principal selects the activation/create-account path.
4. Principal enters the activation credential.
5. System validates that the credential is known, unused and valid.
6. On success, Principal sets a personal password.
7. Account activates with the Principal role.
8. The user is routed to the Principal dashboard.
9. Invalid, expired, revoked or previously redeemed credentials are rejected.

```mermaid
flowchart TD
    A[Principal opens Professor Sign In] --> B[Select Principal activation]
    B --> C[Enter special credential]
    C --> D{Credential valid and unused?}
    D -->|No| E[Reject and show reason]
    D -->|Yes| F[Set personal password]
    F --> G[Activate Principal role]
    G --> H[Principal dashboard]
```

## 6. Professor invitation onboarding

1. Principal opens Professor Invitation Management.
2. Principal generates one unique invitation for one selected Professor.
3. Invitation is created with Unused status.
4. Principal shares that individual code with the selected Professor.
5. Professor opens Professor Sign In and selects Create Account.
6. Professor enters full name, official email, optional staff ID and invitation code.
7. System validates code existence, status and expiry.
8. On success, Professor creates a personal password.
9. Account activates with Professor role.
10. Invitation changes to Redeemed and is linked to that account.
11. A second redemption attempt is rejected.
12. Principal may revoke an unused invitation. Expiry and reissue policy remain Open Decisions.

```mermaid
flowchart TD
    A[Principal generates individual code] --> B[Status Unused]
    B --> C[Share code with selected Professor]
    C --> D[Professor opens Professor Sign In]
    D --> E[Create Account]
    E --> F[Enter name, official email, optional staff ID and code]
    F --> G{Valid, unused, unexpired, not revoked?}
    G -->|No| H[Reject redemption]
    G -->|Yes| I[Create Professor account and password]
    I --> J[Mark code Redeemed]
    J --> K[Professor dashboard]
    K --> L[Later reuse attempt]
    L --> M[Reject: already redeemed]
```

### 6.1 Invitation statuses

| Status | Meaning | Redeemable? |
|---|---|---:|
| Unused | Generated and available | Yes, if not expired/revoked |
| Redeemed | Used to activate one Professor | No |
| Expired | Past configured expiry | No |
| Revoked | Invalidated by Principal | No |

## 7. Student account registration

1. Student opens Student Sign In.
2. Student selects Create Account.
3. Student enters full name, unique college registration number, course, email and password.
4. System validates required fields and registration-number uniqueness.
5. Duplicate registration number is rejected.
6. Valid registration creates a Student account in the prototype.
7. Student signs in and is routed to Student dashboard.
8. Student account registration is separate from event registration.

```mermaid
flowchart TD
    A[Student Sign In] --> B[Create Account]
    B --> C[Enter name, registration number, course, email, password]
    C --> D{Fields valid?}
    D -->|No| E[Show validation]
    E --> C
    D -->|Yes| F{Registration number unique?}
    F -->|No| G[Reject duplicate]
    F -->|Yes| H[Create Student account]
    H --> I[Student dashboard]
```

## 8. Role-based dashboard routing and access checks

1. User authenticates through the relevant entry point.
2. Application resolves the role from the dummy account record.
3. Application checks account status.
4. Application routes to the correct dashboard.
5. Every protected action invokes a role/action check at the operation layer.
6. If role or record constraints fail, the action is rejected and no sample data is changed.
7. Hiding controls is a usability measure only, not the permission enforcement mechanism.

```mermaid
flowchart TD
    A[Protected action invoked] --> B[Resolve active account]
    B --> C{Account active?}
    C -->|No| D[Deny]
    C -->|Yes| E[Check role and action]
    E --> F{Permitted?}
    F -->|No| D
    F -->|Yes| G[Check record constraints]
    G --> H{Valid?}
    H -->|No| D
    H -->|Yes| I[Perform mock action]
```

## 9. Student account management

| Action | Main Admin | Principal | Professor | Student |
|---|---:|---:|---:|---:|
| View student account | Yes* | Yes | Yes | Own |
| Update student account | Yes* | Yes | Yes | Permitted own fields |
| Deactivate student account | Yes* | Yes | Yes | No |
| Permanently delete student account | No | Yes | No | No |

`*` Main Admin platform-wide user management is subject to the permanent-deletion restriction; exact student update/deactivation scope remains an Open Decision if a narrower scope is intended.

### 9.1 Deactivation

1. Principal or Professor (and Main Admin only within its approved user-management scope) opens the student account.
2. Actor selects Deactivate.
3. Prototype confirms the action.
4. Account status becomes Deactivated.
5. Student sign-in and protected access are blocked.
6. Student account record and linked history remain.

### 9.2 Permanent deletion

1. Principal opens the student account.
2. Principal selects Permanently Delete.
3. Prototype displays a clear confirmation step and linked-record warning.
4. If Principal cancels, no change occurs.
5. If Principal confirms, the prototype demonstrates the action while preserving historical event registrations and audit references.
6. Professor and Main Admin attempts are denied, including direct action invocation.
7. Production deletion/retention behaviour remains blocked until a separate policy is approved.

```mermaid
flowchart TD
    A[Open student account] --> B{Actor role}
    B -->|Principal| C[View / Update / Deactivate / Delete]
    B -->|Professor| D[View / Update / Deactivate]
    B -->|Main Admin| E[Platform user management; no delete]
    B -->|Student| F[Own permitted profile]
    C --> G{Delete selected?}
    G -->|No| H[Perform permitted action]
    G -->|Yes| I[Confirm and show linked-record warning]
    I --> J{Principal confirms?}
    J -->|No| K[Cancel]
    J -->|Yes| L[Simulate deletion; retain linked history]
    D --> M[Delete attempt denied]
    E --> M
```

## 10. Event and placement management

1. Principal or Professor opens the relevant management section.
2. Actor creates or edits event/placement details.
3. Content may be saved as Draft or submitted for review.
4. Editing does not automatically publish.
5. A separate authorised publication decision changes the content to Published.
6. Only approved/published information appears in student-facing views.
7. The identity of the authorised reviewer and exact publication authority remain Open Decisions.

## 11. Student event discovery and registration

Preserve the existing workflow:
1. Student opens Events or Calendar.
2. Student searches and applies combined filters.
3. Student opens an approved event's details.
4. Student submits individual or team event registration if permitted.
5. Registration receives Pending status.
6. Student can cancel only while Pending and after confirmation.
7. Permitted event managers may update status to Selected or Not selected.
8. Registration records remain distinct from the Student account.

## 12. Placement discovery

1. Student opens Placement Opportunities.
2. Prototype checks the inherited semester 5/6 eligibility rule.
3. Eligible student sees approved placement information.
4. Non-eligible student sees a concise eligibility message and no placement records.
5. The trusted academic data source and final eligibility policy are Open Decisions.

## 13. Main Admin dashboard workflow

Main Admin opens the private dashboard and can navigate these eight sections:
- Overview
- User Management
- Role Management
- Analytics
- System Monitoring
- Error Logs
- Activity / Audit Logs
- Platform Settings

The Analytics, System Monitoring, Error Logs and Activity / Audit Logs sections use simulated sample records only. Date-range and activity-type filters appear where useful. No sample record may be labelled as a real production error or infrastructure event.

## 14. UI and exception paths

- Invalid credentials: show a generic sign-in error.
- Deactivated account: deny sign-in and explain account status without exposing private data.
- Invalid/expired/revoked/redeemed invitation: reject activation.
- Duplicate student registration number: reject registration and preserve other form values.
- Unauthorised dashboard/action: deny access; do not mutate data.
- Professor/Main Admin permanent deletion attempt: deny.
- Principal deletion cancellation: leave account unchanged.
- Deactivation: retain account and block access.
- Event/placement edit without approval: retain non-published state.
- Empty filters: show empty state and clear-filter action.
- Simulated monitoring/error record: label as Sample Data / Simulated.
- Loading, validation, success and error states must be visible and understandable.

## 15. Main Admin role functionality monitoring

1. Main Admin opens the Main Admin dashboard and selects the role dropdown.
2. The dropdown contains only Principal, Professors and Students.
3. The selected role view shows the role-owned functionality and evidence-backed operational status.
4. Principal view: activation, Professor invitations, student-account management functions, errors and failed operations.
5. Professor view: event create/edit, placement management, student-account functions, errors and failed operations.
6. Student view: account registration/login, event discovery/registration, registration status and access/functionality errors.
7. Main Admin can inspect unresolved issues with affected role, functionality, description, date/time, severity and status.
8. The view does not impersonate the selected role or grant routine Principal/Professor operations.

## 16. Analytics and error review

1. Main Admin opens Analytics and reviews registered students, Professor/Principal accounts, published events, Technical/Cultural statistics, registrations, most participated category, placement drives and platform usage.
2. Most viewed events are shown only when view-tracking data exists; otherwise display an unavailable state.
3. Registration totals are explicitly labelled registrations, not attendance.
4. Main Admin opens Error Logs/System Monitoring and filters by role, functionality, severity, status or date.
5. Each issue displays affected role, affected functionality, description, date/time, severity and current status.
6. Main Admin opens the unresolved-issues view to review outstanding issues.
7. Prototype issues are marked simulated/sample; unconnected sources are marked Not Connected.

## 17. AI Event Assistance workflow

1. Visitor or student opens AI Event Assistance.
2. Assistant answers public event questions using approved/published event and FAQ records.
3. Recommendations follow the required event field structure; unavailable data is explicitly marked.
4. If the user requests registration or a student-specific feature, require sign-in/account creation.
5. After authentication, query only the current student's authorised registration records.
6. Return one of Pending, Selected, Not Selected or Cancelled from the stored record.
7. Registration/cancellation action requires explicit student confirmation and an authorised operation. Do not claim success before persistence confirmation.
8. Do not expose other students' data or invent event details.

## 18. AI Placement Drive Assistance workflow

1. Student asks about available drives, company, role, skills, eligibility or recruitment procedure.
2. Assistant retrieves approved/published placement records only.
3. For preparation questions, respond in order: explain concept, practical example, preparation guidance, practice questions where appropriate.
4. Clearly separate database-verified drive facts from general preparation advice.
5. Do not guarantee offers/selection, invent facts or submit applications/student information.

## 19. AI Announcement workflow

1. Announcement selector reads approved event, placement and event-result records.
2. Classifies items as Upcoming Events, Important Updates or Winners and Achievements.
3. Excludes expired/duplicate/irrelevant items; expired events cannot be marked upcoming.
4. Prioritises urgent/upcoming information and attaches relevant source links.
5. Generates the fixed columns TYPE, EVENT / UPDATE, DATE / TIME, STATUS.
6. Displays a stationary heading and continuously moving right-to-left text rows, with pause-on-hover and responsive layout.
7. Prototype displays at least two sample items per category. No sample result is presented as real.
8. Authorised announcement add/edit/remove operations follow the yet-to-be-approved permission and publication policy.

## 20. Student account, event registration and winner records

1. Student creates one account/profile using a unique college registration number.
2. When the student registers for an event, create a separate event-registration record referencing the existing student and event.
3. Additional event registrations create additional registration records, not duplicate student accounts.
4. Registration history is retrievable and status remains Pending, Selected, Not Selected or Cancelled.
5. Finalist/winner results are stored separately against the event and the corresponding student/team.
6. Announcement winner positions are retrieved only from approved result records.
7. Student account deactivation or deletion must not delete historical event registrations or result records. Post-deletion identity retention/anonymisation remains an Open Decision.
8. Registration is not attendance; no attendance is inferred.

## 21. Placement section workflow

1. Student opens the existing placement section.
2. Each published placement shows company name/logo (when verified), job role, required skills, eligibility, recruitment date/deadline and application information/link.
3. At the bottom, show a horizontal moving strip of up to five verified hiring-company logos.
4. If fewer than five companies have verified logos and hiring association, show only those available.
5. Do not redesign unrelated placement page components or invent companies/partnerships.

## 22. Open workflow decisions

Principal credential expiry/recovery; invitation expiry and reissue; staff ID requirement; Main Admin student update/deactivation scope; publication reviewer; placement eligibility source; team rules; event registration cut-offs; and retention of historical records after permanent student deletion.
