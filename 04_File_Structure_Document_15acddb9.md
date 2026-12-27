# KLE Connect — Application File and Module Structure Document

| Document control | Value |
|---|---|
| Document ID | KLE-FS-004 |
| Version | 4.0 |
| Status | Finalized logical module structure; adapt to existing stack |
| Revision date | 27 December 2026 |

## 1. Objective

Organise the existing frontend prototype around KLE Connect capabilities while preserving the current project stack. This is a logical module map, not a mandate to adopt a framework, language or backend. The current prototype contains dummy data and mock authentication only.

## 2. Proposed high-level structure

```text
kle-connect/
├── frontend/
│   ├── pages/
│   │   ├── public-home/
│   │   ├── authentication/
│   │   │   ├── student-sign-in/
│   │   │   ├── professor-sign-in/
│   │   │   ├── student-registration/
│   │   │   └── professor-registration/
│   │   ├── private-admin/
│   │   ├── student-dashboard/
│   │   ├── professor-dashboard/
│   │   ├── principal-dashboard/
│   │   ├── events/
│   │   ├── event-registration/
│   │   ├── calendar/
│   │   ├── placements/
│   │   ├── ai-event-assistance/
│   │   ├── ai-placement-drive-assistance/
│   │   ├── ai-announcement/
│   │   └── account/
│   ├── modules/
│   │   ├── auth-session/
│   │   ├── role-routing/
│   │   ├── access-control/
│   │   ├── onboarding/
│   │   │   ├── principal-activation/
│   │   │   ├── professor-invitations/
│   │   │   └── student-registration/
│   │   ├── user-management/
│   │   ├── role-management/
│   │   ├── events/
│   │   ├── placements/
│   │   ├── company-logo-carousel/
│   │   ├── event-results/
│   │   ├── announcement-feed/
│   │   ├── ai-event-assistance/
│   │   ├── ai-placement-drive-assistance/
│   │   ├── ai-announcement/
│   │   ├── role-functionality-monitoring/
│   │   ├── analytics-simulation/
│   │   ├── system-monitoring-simulation/
│   │   ├── error-logs-simulation/
│   │   └── activity-audit-simulation/
│   ├── components/
│   │   ├── navigation/
│   │   ├── cards/
│   │   ├── forms/
│   │   ├── filters/
│   │   ├── status/
│   │   ├── confirmations/
│   │   └── feedback-states/
│   ├── assets/
│   ├── styles/
│   ├── services/              # mock data adapters; replaceable later
│   └── sample-data/           # dummy records only
├── future-backend/             # not implemented in current prototype
│   ├── authentication/
│   ├── authorisation/
│   ├── onboarding/
│   ├── user-management/
│   ├── events/
│   ├── registrations/
│   ├── placements/
│   ├── analytics/
│   ├── monitoring/
│   └── audit/
├── future-data-design/
│   ├── logical-model/
│   ├── migrations/             # only after database selection
│   └── access-policies/
├── tests/
│   ├── authentication/
│   ├── onboarding/
│   ├── access-control/
│   ├── account-lifecycle/
│   ├── events/
│   ├── placements/
│   └── analytics-monitoring/
└── documentation/
    ├── 00_INDEX.md
    ├── 01_Product_Requirements_Document.md
    ├── 02_Technical_Requirements_Specification.md
    ├── 03_Database_Design_Document.md
    ├── 04_File_Structure_Document.md
    ├── 05_Architecture_Diagrams.md
    ├── 06_Workflow_Document.md
    └── README.md
```

## 3. Module responsibilities

| Module | Responsibility | Must not own |
|---|---|---|
| public-home | Shared homepage and two public sign-in links | Private role administration |
| authentication | Mock sign-in and sign-out flows | Trusting a user-selected role |
| role-routing | Resolve dummy role and route dashboard | Granting permissions by UI visibility |
| private-admin | Main Admin private route and dashboard | Public signup or third public sign-in |
| principal-activation | Redeem Main Admin-issued activation credential | Public Principal registration |
| professor-invitations | Generate, validate, redeem, expire and revoke individual invitations | Shared/reusable invitation codes |
| student-registration | Student self-registration and unique registration-number validation | Event registration |
| access-control | Role/action checks for every protected operation | Replacing production backend enforcement |
| user-management | View/update/deactivate accounts and Principal-only student deletion | Unapproved deletion/cascade behaviour |
| role-management | Display/manage approved role assignments and permissions | Adding roles beyond the four fixed roles |
| events | Technical/Cultural event content and workflow states | Automatic publication on edit |
| event-registration | Individual/team event registration and status | Account onboarding |
| placements | Concise placement content, eligibility display, verified company assets and review states | Job application submission |
| company-logo-carousel | Display up to five verified hiring-company logos at the placement-section bottom | Invented company names/logos or unverified partnerships |
| event-results | Store approved finalist/winner results separately from registrations | Treating registration status as an event result |
| announcement-feed | Select, prioritise, deduplicate and expire source-linked announcement rows | Hardcoded ticker messages or unsupported facts |
| ai-event-assistance | Answer event questions from approved event records and authorised own-registration data | General placement or unrelated AI scope |
| ai-placement-drive-assistance | Explain approved placement records and provide structured preparation guidance | Guaranteeing offers or submitting applications |
| ai-announcement | Generate the three approved announcement categories and ticker content from source records | Additional AI features or invented winners |
| role-functionality-monitoring | Show Main Admin the status of Principal, Professor and Student-owned functionality | Impersonation or routine role operations |
| analytics-simulation | Sample counters, charts and filters | Claims of live analytics |
| monitoring-simulation | Sample health indicators and usage summaries | Actual infrastructure telemetry |
| error-logs-simulation | Dummy application errors and failed operations | Claims of real server errors |
| activity-audit-simulation | Dummy administrative/account activity records | Production audit assurance |
| sample-data | Demo users, invitations, content, metrics and logs | Real student credentials or records |

## 4. Module boundaries and rules

1. No College, Branch, multi-tenant or branch-permission module.
2. Exactly four roles are represented in fixtures and access rules.
3. Principal and Professor share the same sign-in page.
4. Main Admin route is private and omitted from public navigation.
5. Each Professor invitation is a distinct record with one-time redemption.
6. Account registration and event registration remain separate modules.
7. Student deletion permission is checked in the action layer; only Principal may execute it.
8. Deactivation retains the account record and blocks access.
9. Content edit and content publish are distinct actions.
10. Simulated analytics/logs must carry a sample/simulated marker.
11. Future backend modules are placeholders for a later stage, not current implementation requirements.
12. Existing project technology should be retained unless a separately approved technical decision changes it.

## 5. Test ownership

- Authentication: two public sign-in options, shared Professor/Principal sign-in, private Main Admin route.
- Onboarding: Principal activation, single-use invitations and Student registration.
- Access control: positive and negative checks for every role and protected action.
- User management: view/update/deactivate/delete restrictions and retention behaviour.
- Events: add/edit, review gate, discovery, filters, calendar and registration.
- Placements: add/edit, review gate and eligibility display.
- Analytics/monitoring: sample labels, required metrics, role dropdown, error detail fields, unresolved issue review, filters and no registration/attendance conflation.
- AI: three features only, approved source retrieval, student data isolation, no invented claims and explicit confirmation for state-changing operations.
- Announcements: all categories, source links, sample fixtures, expiry/deduplication and responsive ticker.
- Placement: concise content fields and verified-logo carousel fallback behaviour.
- Results/data integrity: one student account, multiple linked registrations, distinct result records and historical record retention.
- Responsive UI: desktop, tablet and mobile.

## 6. Summary

Keep the current frontend stack and separate mock services from future integrations. The module structure supports one college, four roles, two public sign-in choices, controlled onboarding, role/action enforcement and simulated administration without introducing multi-college or branch functionality.
