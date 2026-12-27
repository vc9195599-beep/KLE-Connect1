# User Journey and Workflow Document

| Document control | Value |
|---|---|
| Project | KLE Campus Events & Placement Platform |
| Document ID | KLE-WF-006 |
| Version | 2.0 |
| Status | Updated proposed workflows |

## 1. Purpose

Describe the approved user journeys and state transitions. The workflows apply to the frontend prototype using sample data and define the behaviour expected from a future production backend.

## 2. User groups

- Main Admin — platform-wide governance and management.
- Principal — college-level authority; approves Professor access and manages college events/registrations/placement information.
- Professor — publisher/manager only after Principal approval and within assigned scope.
- Student — discovers approved events, registers individually or as a team, and accesses placements only when in semester 5 or 6.

## 3. Entry, introduction and sign-in

1. Visitor opens the KLE platform.
2. Platform displays three introduction cards before sign-in.
3. Visitor navigates cards using left/right arrows.
4. Cards explain why the portal exists, its purpose and how Students/Professors/Principals use it.
5. Visitor selects Continue to KLE Sign In.
6. Identity is verified through the future KLE-approved method.
7. Platform resolves role, college/branch and academic semester from trusted records.
8. User is routed to the correct role dashboard.
9. Non-KLE or unverified users are denied protected access.

```mermaid
flowchart TD
    A[Open portal] --> B[Three-card introduction]
    B --> C[Left/right card navigation]
    C --> D[Continue to KLE sign in]
    D --> E{KLE identity verified?}
    E -->|No| F[Access denied / help]
    E -->|Yes| G[Resolve role, college and semester]
    G --> H[Route to role dashboard]
```

## 4. Professor access request and Principal approval

1. Applicant submits full name, college/branch, official college email and phone number.
2. Authentication credential is handled by the selected identity provider; never store a plaintext password in an application form record.
3. Request is created with Pending status.
4. Principal reviews applicant identity and college affiliation.
5. Principal approves or rejects the request and may record a reason.
6. Approved Professor receives only the assigned publisher scope.
7. Pending/rejected applicants cannot add/edit events, manage registrations or publish placement information.
8. Main Admin retains platform-wide oversight and exceptional governance.

```mermaid
flowchart TD
    A[Professor access request] --> B[Validate KLE details]
    B --> C[Pending request]
    C --> D[Principal review]
    D --> E{Decision}
    E -->|Approve| F[Activate Professor role and assigned scope]
    E -->|Reject| G[Reject with reason; no publisher access]
    E -->|Pending| H[Keep request pending]
```

## 5. Student journey — discover events

1. Student signs in and opens the dashboard.
2. Student selects All Events, Technical, Cultural or Calendar.
3. Student searches by keyword and applies college/branch, category and date filters.
4. Platform displays only approved/published matching events.
5. Student opens the selected event's details.
6. Student reviews poster, name, host college/branch, date/time, category, eligibility, venue, instructions and approved contact information.
7. Student may register from the details page if eligible and registration is available.

```mermaid
flowchart TD
    A[Student dashboard] --> B[Events / Calendar]
    B --> C[Search and filters]
    C --> D[Approved event results]
    D --> E[View Details]
    E --> F[Review event information]
    F --> G{Register?}
    G -->|No| H[Back to events]
    G -->|Yes| I[Registration flow]
```

## 6. Individual event registration

1. Student opens an approved event's details.
2. Student selects Register.
3. Form displays Full Name, Phone Number, Register Number and Semester.
4. Verified profile values may be prefilled; student confirms or supplies permitted missing values.
5. System validates required fields, event availability and duplicate registration.
6. Student submits.
7. Platform confirms success and displays event name, organising college, registration date and Pending status.
8. Student can view the registration under My Registrations.
9. Student may cancel only while status is Pending.
10. Once authorised event staff updates status to Selected or Not selected, student cancellation is disabled.

```mermaid
flowchart TD
    A[Open Event Details] --> B[Register]
    B --> C[Enter/confirm required student fields]
    C --> D{Validation passed?}
    D -->|No| E[Show field errors]
    E --> C
    D -->|Yes| F[Submit registration]
    F --> G[Success card: Pending]
    G --> H{Student cancels?}
    H -->|Yes and still Pending| I[Confirm cancellation]
    I --> J[Cancelled]
    H -->|No| K[Await authorised review]
    K --> L[Selected / Not selected]
```

## 7. Team registration

1. Student opens the event details and selects Team Registration where supported.
2. Student enters Team Name, Team Leader and Team Members.
3. One team leader/member submits the registration.
4. System validates required team information and event availability.
5. Team registration is created with Pending status.
6. Authorised Principal/Professor reviews the team entry.
7. Status changes to Selected or Not selected.
8. Status updates are visible to the submitting team context and authorised event managers.
9. Team member identity/consent and team-size rules must be confirmed before production.

```mermaid
flowchart TD
    A[Choose Team Registration] --> B[Enter team name, leader and members]
    B --> C[One team representative submits]
    C --> D{Valid?}
    D -->|No| E[Show errors]
    E --> B
    D -->|Yes| F[Create Pending team registration]
    F --> G[Authorised review]
    G --> H[Selected / Not selected]
    H --> I[Show status to permitted team context]
```

## 8. Registration management and shortlisting

1. Principal or approved Professor opens the management dashboard.
2. User selects an event within their authorised college/event scope.
3. Platform lists individual and team registrations permitted to that user.
4. Reviewer checks submitted details and eligibility.
5. Reviewer keeps status Pending, or updates it to Selected/Not selected.
6. Platform records actor, timestamp and status change.
7. Student/team sees the updated status through the permitted view.
8. Student cannot alter selection status.

```mermaid
flowchart TD
    A[Principal / approved Professor] --> B[Select authorised event]
    B --> C[View permitted registrations]
    C --> D[Review entries]
    D --> E{Decision}
    E -->|Pending| F[Leave pending]
    E -->|Selected| G[Set Selected]
    E -->|Not selected| H[Set Not selected]
    G --> I[Audit and update permitted student view]
    H --> I
```

## 9. Event creation, editing and publication

1. Principal or approved Professor opens Add Event.
2. User enters event name, description, organising college/branch, venue, date/time, category, eligibility, instructions and approved contact details; uploads poster.
3. User saves Draft or submits for review.
4. System validates fields and poster.
5. Authorised reviewer approves, requests correction or rejects.
6. Only approved/published events appear in student event listings, search and calendar.
7. Editing a published event must follow the configured review/version rule; exact live-version behaviour is an Open Decision.
8. All changes are audited.

```mermaid
flowchart TD
    A[Principal / approved Professor] --> B[Add or edit event]
    B --> C[Validate details and poster]
    C --> D[Save Draft or Submit for Review]
    D --> E{Review decision}
    E -->|Correction| F[Return reason to submitter]
    F --> B
    E -->|Reject| G[Keep unpublished]
    E -->|Approve| H[Publish approved event]
    H --> I[Student listing, search and calendar]
```

## 10. Event calendar journey

1. Student opens Event Calendar.
2. Calendar displays approved events.
3. Student filters by branch/college and Technical/Cultural category.
4. Student selects an event marker/card.
5. Platform opens the matching Event Details page.
6. Calendar itself is view-only; student registers from Event Details.

## 11. Placement journey — eligible student

1. Student signs in.
2. Platform reads trusted semester data.
3. If semester is 5 or 6, Placement Opportunities appears.
4. Student searches by company/job role and filters by college/branch, batch and drive status.
5. Student opens a placement detail page.
6. Student reviews company, role, compensation, location, eligibility, stages, schedule and approved contact.
7. Student views approved updates/outcomes subject to privacy rules.
8. The platform does not accept job applications.

**Non-eligible student:** If semester is not 5 or 6, hide placement records and show a concise eligibility message. Do not rely on a frontend semester dropdown to grant access.

```mermaid
flowchart TD
    A[Student dashboard] --> B[Check trusted semester]
    B --> C{Semester 5 or 6?}
    C -->|No| D[Show eligibility message; no placement data]
    C -->|Yes| E[Placement listing]
    E --> F[Search and combined filters]
    F --> G[Approved drive cards]
    G --> H[View Details / Updates]
```

## 12. Placement publishing workflow

1. Authorised Professor/Principal opens Placement Management.
2. User creates a placement drive draft with company, job, eligibility, hiring process, schedule, instructions and documents.
3. User saves Draft and previews.
4. User submits for review.
5. Authorised reviewer approves, requests correction or rejects.
6. Only approved placement information is published to eligible students.
7. Updates/results are added through an authorised update form.
8. Named outcomes require college authorisation and student consent; otherwise publish aggregate/anonymised information.

```mermaid
flowchart TD
    A[Authorised placement publisher] --> B[Create drive]
    B --> C[Save Draft]
    C --> D[Preview]
    D --> E[Submit for Review]
    E --> F{Reviewer decision}
    F -->|Correction| B
    F -->|Reject| G[Remain unpublished]
    F -->|Approve| H[Publish to eligible students]
    H --> I[Add approved updates/outcomes]
```

## 13. Main Admin and Principal journeys

**Main Admin**
- Opens platform-wide dashboard.
- Manages platform-level access, college records and governance.
- Oversees Principals, role assignments, audit records and exceptional issues.
- Does not become the same role as Principal.

**Principal**
- Opens own college dashboard.
- Reviews and approves/rejects Professor access requests.
- Adds/edits/manages college events.
- Manages registrations and shortlisting for events within scope.
- Adds/edits/manages placement information within scope.
- Reviews submissions and audit information relevant to the college.

## 14. Common navigation and interface states

- Back returns to the previous in-app page; if no valid in-app history exists, return to the role dashboard.
- Search and filters work together; Clear Filters restores the default result set.
- Loading state appears while data is being retrieved.
- Empty state explains that no matching events/placements exist and offers a clear-filter action.
- Error state explains the issue and provides retry/back where appropriate.
- Success state confirms the action and next available step.
- Form validation identifies the field requiring correction.
- Sample/demo records are clearly labelled as Sample Data.

## 15. Exception paths

- Non-KLE identity: deny protected access.
- Professor request pending/rejected: no publishing controls.
- Unapproved event: not visible to students or student search/calendar.
- Registration validation failure: preserve entered values and show field errors.
- Duplicate registration: explain that a registration already exists.
- Cancellation after Pending: disable action and explain that only Pending can be cancelled.
- Placement access by non-eligible student: show eligibility message and return no placement records.
- AI/file/notification service unavailable: allow manual workflows and core browsing to continue where possible.
- Empty search/filter results: show empty state; do not fabricate sample matches in a live query.

## 16. Open workflow decisions

Team size and membership rules, cancellation cut-off, duplicate-registration policy exceptions, event publication delegation, event edit/version behaviour, placement reviewer identity, notification channels, and named-outcome consent process require stakeholder confirmation before production.
