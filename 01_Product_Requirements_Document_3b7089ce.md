# Product Requirements Document (PRD)

| Document control | Value |
|---|---|
| Project | KLE Campus Events & Placement Platform |
| Document ID | KLE-PRD-001 |
| Version | 2.0 |
| Status | Updated requirements baseline — stakeholder review |
| Audience | KLE stakeholders, product/design team, Google AI Studio and developers |

## 1. Purpose and product summary

The platform centralises verified technical events, cultural events and placement-drive information across participating KLE colleges. It reduces fragmented communication and gives authorised KLE students one place to discover approved opportunities.

The platform supports internal event registration, individual and team registrations, registration status tracking and authorised shortlisting. Placement discovery is restricted to verified 5th- and 6th-semester students. This is not a public portal and does not include job application submission.

## 2. Problem statement

- Event announcements are scattered across college channels and messaging groups.
- Students may miss events hosted by another KLE college.
- Eligibility, venue, schedule and organiser contact details are difficult to retrieve.
- Event registration and selection status are difficult to track consistently.
- Placement-drive information is not easy to search or compare across branches.
- Authorised college staff need a controlled way to publish and update verified information.

## 3. Product objectives

1. Provide a single KLE-restricted discovery portal.
2. Show students only approved/published event and placement information.
3. Support event search, category filters, branch filters, calendar discovery and detail pages.
4. Enable eligible students to register for multiple events, individually or as a team.
5. Enable authorised Professors and Principals to manage event content and registration shortlisting.
6. Provide placement-drive information only to 5th/6th-semester students.
7. Require Principal approval before Professor publishing access is granted.
8. Keep the first frontend prototype independent of an unfinalised database decision.

## 4. Users, roles and permissions

### 4.1 Role hierarchy

```mermaid
flowchart TD
    MA[Main Admin - platform-wide authority]
    P[Principal - college-level authority]
    PR[Professor - approved publisher]
    ST[Student - discovery and registration]
    MA --> P
    P --> PR
    P --> ST
```

The Main Admin is separate from the Principal and has full platform-wide management authority across colleges, users, events, registrations/shortlisting and placement content. The Principal is the college-level authority with Professor approval responsibility. Professor and Student are user roles under the Principal's college context; they are not administrator roles.

### 4.2 Permission matrix

| Capability | Main Admin | Principal | Approved Professor | Student |
|---|---|---|---|---|
| Platform-wide settings and access governance | Yes | No | No | No |
| Approve Professor access request | Oversight / exceptional governance | Yes, for own college | No | No |
| Add/edit/manage college events | Yes | Yes, own college scope | Yes, authorised scope | No |
| Approve/publish event information | Platform-wide governance | Yes, own college scope | Only if specifically delegated; otherwise submit for approval | No |
| View approved event details/calendar | Yes | Yes | Yes | Yes |
| Register for events | No special need; administrative access only | No special need | No | Yes |
| Manage event registrations/shortlisting | Yes | Yes, own college scope | Yes, authorised event scope | No |
| Cancel own event registration while Pending | Not applicable | Not applicable | Not applicable | Yes |
| Add/edit/manage placement drives | Yes | Yes, own college scope | Yes, approved placement scope | No |
| View placement information | Yes | Yes | Yes | Only verified 5th/6th semester |
| View/manage student private data | Restricted administrative need | Own college and necessary scope | Only necessary event/placement scope | Own data only |

**Permission rule:** A Professor's access request must be approved by the Principal before publishing or managing access is enabled. A Professor must not self-approve. A Professor may create/update records only within the assigned college/branch scope. The exact publication approval delegation remains an Open Decision; until confirmed, submissions require Principal review.

## 5. Scope

### 5.1 In scope

**Entry and authentication**
- KLE-only access.
- Introduction carousel before sign-in, containing exactly three informational cards.
- Sign-in/login entry after the introduction.
- Role resolution after verified identity; a user-selected role is not proof of permission.

**Introduction cards**
- Card 1: Why the platform exists — fragmented event and placement information is brought together.
- Card 2: Purpose — discover approved technical, cultural and placement information across KLE colleges.
- Card 3: How it helps — students find opportunities and register; Professors publish/manage; Principals approve and oversee.
- Left and right arrows; clear active-card indicator; responsive layout; Continue to KLE Sign In action.
- Content is explanatory and may be refined; it does not expose protected records before login.

**Student dashboard**
- Announcements and updates.
- Upcoming events.
- Technical events.
- Cultural events.
- Event calendar.
- My Registrations / Team Registrations.
- Placement Opportunities only for eligible 5th/6th-semester students.
- Separate Campus Events and Placement assistant entry points if retained in the frontend prototype.

**Events**
- Categories: Technical and Cultural.
- Event listing cards show poster, event name, organising college/branch, date/time, category, eligibility/participation scope and View Details.
- Search by event name, description, college/branch and relevant keywords.
- Filters: category, college/branch, date, eligibility/participation scope and event status where appropriate. Filters must combine.
- Only approved/published events are visible to students.
- Event details show poster, name, organising college/branch, date/time, category, eligibility/participation scope, venue/location, description/participation instructions and approved contact information.
- Register option appears on eligible upcoming event details.

**Event registration**
- Student can register for multiple events.
- Individual registration fields: Full Name, Phone Number, Register Number and Semester. Populate verified fields from profile where available; avoid unnecessary re-entry.
- Submit action with validation and confirmation.
- After success, show a registration-success card containing “Registration successful!”, event name, organising college, registration date and current status.
- Status values: Pending, Selected, Not selected. Show a clear status indicator; the design may use a small close/cancel control at the card's left edge.
- Student can cancel only while status is Pending. Selected and Not selected registrations cannot be cancelled through this action.
- Cancellation requires confirmation and changes status according to the approved business rule; retain an audit record.
- Registration data is private and visible only to the student and authorised Principal/Professor roles.

**Team registration**
- Team Name.
- Team Leader.
- Team Members.
- One team leader/member submits the team registration on behalf of the team.
- Show registration confirmation and status updates to the submitting team context and authorised event managers.
- Status updates include Selected and Not selected; Pending is the initial status.
- Team member data must be protected. Exact member identity fields, team-size limits and consent rules are Open Decisions.

**Event calendar**
- Calendar view with event markers.
- Filter by college/branch and event category (Technical/Cultural).
- Search may be available consistently with event catalogue.
- Selecting an event opens its Event Details page.
- Calendar is a discovery/view-only surface; registration is performed on Event Details.
- Show only approved/published events.

**Professor access request/login**
- Professor access request fields: Full Name, College/Branch, Official College Email, Phone Number and Password/secure authentication credential.
- The UI must distinguish an access request from an approved login. Do not grant publisher access immediately after request.
- Principal approves or rejects the Professor request. Pending requests show status and cannot publish.
- Authentication credentials must be handled by the selected identity provider; never store plaintext passwords in application records.

**Professor dashboard**
- Event cards similar to the student view, plus authorised management actions.
- Add Event.
- Edit Event.
- Manage Registrations / Shortlisting.
- Placement section: add, edit and manage placement-drive information within authorised scope.
- View own submissions, review status and correction requests.
- Approved Professors can create events for their own college and post verified event information hosted by another participating KLE college. The host college/branch must remain accurate; editing or managing another college's record requires the relevant authorised scope.

**Event form**
- Upload poster.
- Event name.
- Description.
- Organising college/branch.
- Venue/location.
- Date and time.
- Category: Technical or Cultural.
- Eligibility/participation scope.
- Participation instructions.
- Approved contact information.
- Save Draft / Submit for Review; edit existing records within permission scope.
- AI poster/PDF extraction, if enabled, creates a draft only and requires human verification.

**Principal dashboard**
- Approve/reject Professor access requests for the Principal's college.
- Add, edit and manage events for the Principal's college.
- Manage event registrations and shortlisting.
- Add/edit/manage placement information for the Principal's college.
- Review Professor submissions and publishing status.
- View relevant audit information.

**Main Admin dashboard**
- Platform-wide management and oversight.
- Manage college records and role/access governance.
- Manage/oversee Principals and exceptional access issues.
- Manage platform-wide content, settings and audit oversight.
- Main Admin permissions must not be merged into the Principal role.

**Placements**
- Placement section is visible from the main student dashboard only to verified 5th/6th-semester students.
- Listing page: heading/introduction, search by company or job role, filters for college/branch, batch and drive status, cards with company name/logo, job role, location, eligibility, compensation and drive status, View Details.
- Details page: company overview, role/description, salary/package or stipend, location, employment type, eligibility, assessment/interview stages, drive schedule/instructions and approved placement-cell contact.
- Updates/outcomes page: drive announcements, assessment/interview updates, confirmed outcomes and privacy-protected placement information.
- Professor/authorised placement staff dashboard: overview, Add New Placement Drive, Manage Existing Drives, Edit Information, Update Results and View Submission/Review Status.
- Placement form sections: Company Information, Job Information, Eligibility Criteria, Hiring Process, Drive Schedule, Additional Instructions/Documents.
- Actions: Save as Draft, Preview, Submit for Review.
- Workflow: authorised placement publisher creates draft → submits for review → authorised reviewer approves/requests correction/rejects → approved information is published.
- No in-platform job application or placement registration in this release.

**Shared interaction requirements**
- Working navigation and consistent Back behaviour.
- Search and filters must return correct content and combine logically.
- Correct record opens from View Details.
- Loading, empty, error, success and validation states.
- Responsive desktop, laptop, tablet and mobile layouts.
- Clearly labelled sample data during frontend development.

### 5.2 Out of scope

- Public access for non-KLE users.
- Job application submission or offer acceptance.
- Payment processing, attendance management or certificate repository.
- WhatsApp integration or public social networking.
- Automatic AI approval/publication.
- Final database selection or production integration during the frontend-only prototype unless separately authorised.

## 6. Screen inventory

| ID | Screen | Primary audience |
|---|---|---|
| SCR-01 | Introduction carousel (3 cards) | All visitors; informational only |
| SCR-02 | KLE sign-in | KLE users |
| SCR-03 | Student dashboard | Student |
| SCR-04 | Events listing (All/Technical/Cultural) | All signed-in roles |
| SCR-05 | Event details | All signed-in roles |
| SCR-06 | Event registration | Student |
| SCR-07 | Registration success / My Registrations | Student |
| SCR-08 | Team registration | Student |
| SCR-09 | Event calendar | All signed-in roles |
| SCR-10 | Professor access request/status | Professor applicant |
| SCR-11 | Professor dashboard | Approved Professor |
| SCR-12 | Event create/edit form | Principal/approved Professor |
| SCR-13 | Registration management/shortlisting | Principal/authorised Professor |
| SCR-14 | Principal dashboard / Professor approvals | Principal |
| SCR-15 | Main Admin dashboard | Main Admin |
| SCR-16 | Placement listing | Eligible 5th/6th semester Student |
| SCR-17 | Placement details | Eligible Student / authorised staff |
| SCR-18 | Placement updates/outcomes | Eligible Student / authorised staff |
| SCR-19 | Placement management dashboard/form | Authorised Professor/Principal |
| SCR-20 | Review queue / submission status | Principal/Main Admin and authorised submitter |
| SCR-21 | AI assistants (if included) | Signed-in authorised users |

## 7. Functional requirements

Requirements use unique IDs and “shall” statements.

### 7.1 Access and roles
- **FR-ACC-01:** The system shall restrict protected application access to verified KLE users.
- **FR-ACC-02:** The system shall resolve role and college scope from trusted records after authentication.
- **FR-ACC-03:** The system shall maintain separate Main Admin and Principal roles.
- **FR-ACC-04:** The system shall require Principal approval before a Professor receives publisher permissions.
- **FR-ACC-05:** A pending/rejected Professor applicant shall not access publishing or registration-management controls.
- **FR-ACC-06:** The system shall enforce role permissions for every protected action.

### 7.2 Event discovery
- **FR-EVT-01:** The system shall display only approved/published events to students.
- **FR-EVT-02:** The system shall provide Technical, Cultural and All Events views.
- **FR-EVT-03:** Event cards shall display poster, name, organising college/branch, date/time, category, eligibility/participation scope and View Details.
- **FR-EVT-04:** Event details shall display all approved event information, participation instructions and approved contact information.
- **FR-EVT-05:** Search shall support relevant event keywords and event attributes.
- **FR-EVT-06:** Category, branch/college, date and other available filters shall combine correctly.
- **FR-EVT-07:** The event calendar shall filter by branch and category and open the correct event detail page.
- **FR-EVT-08:** Calendar selection shall not itself submit a registration.

### 7.3 Event registration
- **FR-REG-01:** An eligible signed-in Student shall be able to register for multiple approved events.
- **FR-REG-02:** Individual registration shall collect/confirm full name, phone number, register number and semester.
- **FR-REG-03:** The system shall validate required fields and prevent duplicate active registration for the same student/event unless explicitly allowed.
- **FR-REG-04:** Successful registration shall show event name, organising college, registration date and status.
- **FR-REG-05:** Registration status shall support Pending, Selected and Not selected.
- **FR-REG-06:** A Student shall be able to cancel their registration only while its status is Pending.
- **FR-REG-07:** Principal and authorised Professor roles shall be able to view and manage registrations within their event scope.
- **FR-REG-08:** Authorised event managers shall be able to shortlist/update selection status.
- **FR-REG-09:** Team registration shall collect team name, team leader and team members; one team representative shall submit.
- **FR-REG-10:** Team status updates shall include Pending, Selected and Not selected and be visible only to authorised users/team context.
- **FR-REG-11:** Registration and team-member data shall not be publicly exposed.

### 7.4 Event publishing
- **FR-PUB-01:** Principal and approved Professor roles shall be able to create event drafts within authorised scope.
- **FR-PUB-02:** Event records shall support draft, submitted, needs-correction, approved, published, rejected and archived states.
- **FR-PUB-03:** Only approved/published events shall appear in student-facing lists, search and calendar.
- **FR-PUB-04:** Changes to published records shall follow the configured review rule and be audited.
- **FR-PUB-05:** Poster/PDF extraction shall create draft suggestions only; a human must verify them.

### 7.5 Placement
- **FR-PLC-01:** Placement navigation and records shall be available only to verified 5th/6th-semester students and authorised staff.
- **FR-PLC-02:** Placement listing shall support company/job-role search.
- **FR-PLC-03:** Placement filters shall include college/branch, batch and drive status and combine correctly.
- **FR-PLC-04:** Placement cards and details shall display the fields defined in Section 5.1.
- **FR-PLC-05:** Authorised staff shall be able to create, edit, preview, save drafts and submit placement drives for review.
- **FR-PLC-06:** Only approved placement information shall be visible to students.
- **FR-PLC-07:** Named placement outcomes shall require college authorisation and student consent; otherwise outcomes shall be anonymised or aggregated.
- **FR-PLC-08:** The platform shall not provide student job-application submission in this release.

### 7.6 Usability and system states
- **FR-UI-01:** The introduction shall show three cards with working left/right navigation before sign-in.
- **FR-UI-02:** All navigation links and buttons shall have a defined working destination/action.
- **FR-UI-03:** Search and filters shall show a clear empty state when no records match.
- **FR-UI-04:** Data-loading operations shall provide loading feedback.
- **FR-UI-05:** Failures shall show a clear, recoverable error message.
- **FR-UI-06:** Successful registration, save and submission actions shall show confirmation.
- **FR-UI-07:** Inner pages shall provide consistent in-app Back navigation with a safe Home/Dashboard fallback.

## 8. Placement eligibility and privacy

The placement area is restricted to students whose trusted academic profile indicates semester 5 or semester 6. A frontend selector alone must not grant eligibility. Other students should see a brief message such as “Placement opportunities are available to eligible 5th- and 6th-semester students” without exposing placement records. Named student results require college authorisation and student consent. Student private information must never be displayed publicly.

## 9. Non-functional requirements

- Responsive at mobile, tablet, laptop and desktop breakpoints.
- Accessible semantic controls, keyboard operation, visible focus and readable contrast.
- Consistent design tokens, spacing, typography and component behaviour.
- No frontend secrets or trusted permission decisions.
- Search/filter operations should remain usable with realistic expected record volumes; final performance targets are an Open Decision.
- Errors must not expose stack traces, credentials or private data.
- Keep technical events, cultural events and placements as distinct functional areas.
- Preserve auditability for access approvals, content approvals, registration changes and shortlisting.

## 10. Design system requirements

| Token | Value |
|---|---|
| Navy blue | `#102A56` |
| Orange | `#F97316` |
| Light blue | `#EFF6FF` |
| White | `#FFFFFF` |
| Dark slate | `#1E293B` |
| Soft grey | `#F1F5F9` |
| Typography | Poppins or Inter |
| Visual style | Clean, modern, professional college portal |

Use navy for primary navigation/headings, orange for primary actions/highlights, white cards on light-blue/soft-grey surfaces, consistent spacing and restrained shadows. Maintain accessible contrast.

## 11. Acceptance criteria

1. A non-KLE identity cannot access protected pages or data.
2. Introduction displays exactly three cards and works with left/right controls on mobile and desktop.
3. A Professor cannot publish before Principal approval.
4. Principal and Main Admin dashboards are distinct; Main Admin retains platform-wide authority.
5. Student event listings show approved events only.
6. Technical/Cultural category buttons, search and combined filters return the correct matching events.
7. View Details opens the selected event's correct record.
8. Calendar branch/category filters work and selecting an event opens its details.
9. Student can register for multiple events and sees the specified success/status card.
10. Pending registrations can be cancelled; Selected/Not selected registrations cannot be cancelled through the student cancel action.
11. Team registration supports one submitting team representative and protected status updates.
12. Principal/authorised Professor can manage registrations and shortlisting only within scope.
13. Only 5th/6th-semester students can access placement records.
14. Placement search/filters and detail navigation work.
15. Only approved placement information is visible to students.
16. Empty, loading, error, validation and success states are present.
17. Sample data is visibly labelled as sample.
18. All layouts remain usable across desktop, tablet and mobile.

## 12. Assumptions and open decisions

See `00_INDEX.md`. In particular, final database, authentication, backend, placement semester source, team size/consent, notification provider and publication delegation are not frozen. The frontend prototype may demonstrate these flows with sample data without pretending they are production integrations.
