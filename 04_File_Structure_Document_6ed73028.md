# Application File and Module Structure Document

| Document control | Value |
|---|---|
| Project | KLE Campus Events & Placement Platform |
| Document ID | KLE-FS-004 |
| Version | 2.0 |
| Status | Proposed logical structure; adapt to selected frontend/backend stack |

## 1. Objective

Organise the application around product capabilities so event discovery, event registration, placements, identity and administration remain understandable and maintainable. This is a proposed structure, not a requirement to use a particular framework or language. Google AI Studio may generate a different structure during the prototype stage; preserve the module boundaries and responsibilities.

## 2. Proposed high-level structure

```text
kle-campus-platform/
├── frontend/
│   ├── pages/
│   │   ├── introduction/
│   │   ├── authentication/
│   │   ├── student-dashboard/
│   │   ├── events/
│   │   │   ├── listing/
│   │   │   ├── details/
│   │   │   ├── calendar/
│   │   │   ├── registration/
│   │   │   └── my-registrations/
│   │   ├── team-registration/
│   │   ├── professor/
│   │   │   ├── access-request/
│   │   │   ├── dashboard/
│   │   │   └── event-management/
│   │   ├── principal/
│   │   │   ├── dashboard/
│   │   │   └── professor-approvals/
│   │   ├── main-admin/
│   │   │   └── dashboard/
│   │   └── placements/
│   │       ├── listing/
│   │       ├── details/
│   │       ├── updates/
│   │       └── management/
│   ├── components/
│   │   ├── navigation/
│   │   ├── cards/
│   │   ├── forms/
│   │   ├── filters/
│   │   ├── calendar/
│   │   ├── status/
│   │   └── feedback-states/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── styles/
│   ├── services/              # prototype data adapters / future API clients
│   └── sample-data/           # clearly labelled dummy records only
├── backend/                   # future; technology not selected
│   ├── identity-access/
│   ├── colleges/
│   ├── professor-approval/
│   ├── student-eligibility/
│   ├── technical-events/
│   ├── cultural-events/
│   ├── event-registration/
│   ├── team-registration/
│   ├── shortlisting/
│   ├── placements/
│   ├── review-publishing/
│   ├── search/
│   ├── notifications/
│   ├── file-management/
│   └── audit/
├── data-design/
│   ├── logical-model/
│   ├── migrations/            # only after database selection
│   ├── access-policies/
│   └── sample-seed-data/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── access-control/
│   ├── registration/
│   ├── placement-eligibility/
│   └── end-to-end/
├── documentation/
│   ├── 00_INDEX.md
│   ├── 01_Product_Requirements_Document.md
│   ├── 02_Technical_Requirements_Specification.md
│   ├── 03_Database_Design_Document.md
│   ├── 04_File_Structure_Document.md
│   ├── 05_Architecture_Diagrams.md
│   └── 06_Workflow_Document.md
└── README.md
```

## 3. Module responsibilities

| Module | Responsibility | Must not own |
|---|---|---|
| introduction | Three-card product explanation and sign-in entry | Protected data access |
| identity-access | KLE authentication and role resolution | Event content rules |
| professor-approval | Principal approval/rejection of Professor access | Self-approval by Professor |
| student-eligibility | Trusted branch/semester context | User-editable eligibility decisions |
| technical-events | Technical event records, listing and details | Placement records |
| cultural-events | Cultural event records, listing and details | Placement records |
| event-registration | Individual registration and status | Professor access approvals |
| team-registration | Team details, submitter and team status | Public team directory |
| shortlisting | Authorised selection/status updates | Student self-selection |
| calendar | Event calendar and filters | Registration submission |
| placements | Company, drive, stage, update and outcome information | Job application submission |
| review-publishing | Draft/review/approval/publication state | AI final approval |
| search | Search and combined filters over permitted records | Permission bypass |
| notifications | In-app/email notification orchestration | Deciding access rights |
| audit | Append-only security/business action history | Editing source records |
| main-admin | Platform-wide governance | College-only restrictions on Principal scope |
| sample-data | Dummy data for prototype | Real student information or credentials |

## 4. Module boundaries

1. The frontend may control visibility for usability, but backend/data services must enforce permissions.
2. The student dashboard must not import or expose Principal/Main Admin management controls.
3. Event registration and shortlisting must be separate capabilities with separate permissions.
4. Technical and Cultural event categories share common UI patterns but retain correct category values and filtering.
5. Placement access checks must happen before placement records are returned.
6. Professor access approval must be independent from event publication approval.
7. The Main Admin module remains separate from Principal dashboard functions.
8. Sample data must be isolated from production data sources.
9. Database-specific adapters must be replaceable until the database decision is made.
10. AI extraction and notification failures must not block manual event entry or ordinary browsing.

## 5. Suggested test ownership

- Introduction: carousel navigation, accessibility, sign-in transition.
- Identity: KLE-only access and role resolution.
- Professor approval: pending, approved, rejected and revoked states.
- Events: category/search/combined filters, approved-only listing and details.
- Registration: validation, multiple events, duplicate prevention, status display and pending-only cancellation.
- Team registration: one submitter, team member validation and protected updates.
- Shortlisting: only Principal/authorised Professor can change status within scope.
- Calendar: branch/category filters and correct detail routing.
- Placements: semester 5/6 gating, search, combined filters, approved-only visibility and privacy.
- Responsive UI: mobile, tablet, laptop and desktop.

## 6. Summary

Use a feature-oriented structure and keep the prototype data adapter separate from future backend integrations. The structure supports the approved role hierarchy, Professor approval, event registration/team registration, shortlisting and restricted placement access without prematurely selecting a framework or database.
