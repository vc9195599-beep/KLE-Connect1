# Logical Data Design Document

| Document control | Value |
|---|---|
| Project | KLE Campus Events & Placement Platform |
| Document ID | KLE-DATA-003 |
| Version | 2.0 |
| Status | Vendor-neutral logical proposal |
| Database | Not selected; Supabase is a candidate only |

## 1. Purpose and status

This document defines the conceptual data entities and relationships needed by the PRD. It is not a final physical schema, SQL migration or database-vendor decision. Google AI Studio's frontend prototype may use sample/local data. Select the database only after backend and security requirements are evaluated.

## 2. Data design principles

- Separate identity, college, role, event, registration, placement and review concepts.
- Use stable internal IDs rather than register numbers as primary keys.
- Keep passwords in an approved identity provider; never store plaintext passwords.
- Treat student phone numbers, register numbers, team membership and placement outcomes as restricted data.
- Store only approved/published content in student-facing query paths.
- Keep an audit trail for access approvals, content approvals, registration changes and shortlisting.
- Apply college/branch scope to Principal and Professor records.
- Placement eligibility is derived from trusted academic data (semester 5 or 6).
- Database-specific types, constraints, row-level policies and indexes are deferred until provider selection.

## 3. Conceptual entity relationship diagram

```mermaid
erDiagram
    COLLEGE ||--o{ USER_PROFILE : contains
    USER_PROFILE ||--o{ ROLE_ASSIGNMENT : receives
    USER_PROFILE ||--o{ PROFESSOR_ACCESS_REQUEST : requests
    USER_PROFILE ||--o{ EVENT : creates
    COLLEGE ||--o{ EVENT : hosts
    EVENT ||--o{ EVENT_REGISTRATION : accepts
    USER_PROFILE ||--o{ EVENT_REGISTRATION : submits
    EVENT_REGISTRATION ||--o| TEAM_REGISTRATION : may_be
    TEAM_REGISTRATION ||--o{ TEAM_MEMBER : contains
    USER_PROFILE ||--o{ TEAM_MEMBER : may_identify
    EVENT ||--o{ REVIEW_ACTION : reviewed_by
    PLACEMENT_DRIVE ||--o{ PLACEMENT_STAGE : contains
    COLLEGE ||--o{ PLACEMENT_DRIVE : owns_scope
    USER_PROFILE ||--o{ PLACEMENT_DRIVE : creates
    PLACEMENT_DRIVE ||--o{ PLACEMENT_UPDATE : has
    USER_PROFILE ||--o{ NOTIFICATION : receives
    USER_PROFILE ||--o{ AUDIT_LOG : performs
```

## 4. Core entities

### 4.1 College
| Attribute | Description |
|---|---|
| college_id | Internal unique identifier |
| official_name | Approved KLE college name |
| branch_code | Official branch/campus code |
| location | Approved campus location |
| active_status | Participating / inactive |

### 4.2 User profile
| Attribute | Description |
|---|---|
| user_id | Internal identity reference |
| college_id | Primary KLE college |
| full_name | Verified display name |
| official_email | Verified KLE email |
| phone_number | Restricted contact field, if collected |
| register_number | Restricted student identifier; nullable for non-students |
| branch | Verified academic branch |
| semester | Current verified semester; used for placement eligibility |
| batch_year | Academic batch |
| account_status | Pending / active / suspended / rejected |
| created_at, updated_at | Audit timestamps |

Authentication credentials are held by the identity provider, not this profile record.

### 4.3 Role assignment
| Attribute | Description |
|---|---|
| assignment_id | Unique assignment |
| user_id | User receiving role |
| role | Main Admin / Principal / Professor / Student |
| college_id | Scope; null only for platform-wide Main Admin |
| status | Pending / active / revoked |
| approved_by | Principal or authorised Main Admin reference |
| approved_at | Approval timestamp |
| valid_from, valid_until | Optional validity window |

Enforce the hierarchy and prevent a Professor from approving their own request. Principal is a distinct role from Main Admin.

### 4.4 Professor access request
| Attribute | Description |
|---|---|
| request_id | Unique request |
| user_id | Applicant identity |
| full_name_snapshot | Submitted name |
| college_id | Requested college/branch |
| official_email_snapshot | Submitted official email |
| phone_snapshot | Submitted phone |
| status | Pending / approved / rejected |
| reviewed_by | Principal user ID |
| review_reason | Reason for rejection/correction |
| submitted_at, reviewed_at | Timestamps |

Do not persist a plaintext password in this entity. Authentication should be handled by the selected identity provider.

## 5. Event entities

### 5.1 Event
| Attribute | Description |
|---|---|
| event_id | Unique event |
| category | Technical / Cultural |
| event_name | Display title |
| description | Approved description |
| poster_asset_id | Poster reference |
| organising_college_id | Host college |
| created_by | Principal/approved Professor |
| event_start_at, event_end_at | Date/time |
| venue | Location |
| eligibility_scope | Approved eligibility/participation text |
| participation_instructions | Instructions |
| approved_contact_name | Approved contact name |
| approved_contact_details | Approved contact channel |
| workflow_status | Draft / Submitted / Needs Correction / Approved / Published / Rejected / Archived |
| event_status | Upcoming / Ongoing / Completed / Cancelled / Postponed |
| published_at | Publication timestamp |
| created_at, updated_at | Timestamps |

### 5.2 Event registration
| Attribute | Description |
|---|---|
| registration_id | Unique registration |
| event_id | Target event |
| student_user_id | Registering student |
| full_name_snapshot | Name at registration time |
| phone_number | Restricted contact |
| register_number | Restricted identifier; validate against trusted profile |
| semester_snapshot | Semester at registration |
| registration_status | Pending / Selected / Not selected / Cancelled |
| registered_at | Registration timestamp |
| cancelled_at | Optional cancellation timestamp |

Recommended integrity rule: one active individual registration per student/event unless an approved event-specific policy says otherwise. Student cancellation is permitted only when status is Pending. Keep cancellation as an auditable state transition.

### 5.3 Team registration
| Attribute | Description |
|---|---|
| team_registration_id | Unique team registration |
| event_id | Target event |
| team_name | Submitted team name |
| team_leader_user_id | Verified leader, where applicable |
| submitted_by_user_id | One team member/leader submits |
| registration_status | Pending / Selected / Not selected / Cancelled |
| registered_at | Timestamp |
| reviewed_by | Authorised reviewer |
| reviewed_at | Timestamp |

### 5.4 Team member
| Attribute | Description |
|---|---|
| team_member_id | Unique member row |
| team_registration_id | Parent team |
| user_id | Verified KLE student identity, if required |
| member_name_snapshot | Only if required and authorised |
| member_role | Leader / Member |
| consent_status | To be defined before production |

Team size, whether every member must have a KLE account, and consent requirements are Open Decisions.

## 6. Placement entities

### 6.1 Company
Company ID, company name, logo asset, overview and approved public/company information.

### 6.2 Placement drive
Drive ID, company ID, college scope, batch, job role, job description, location, employment type, compensation/stipend, eligibility, drive status, schedule, instructions, approved placement-cell contact, created_by, workflow status, publication timestamps.

### 6.3 Placement stage
Stage ID, drive ID, stage name/type (pre-placement, assessment, interview, offer), description, sequence/order, schedule and status.

### 6.4 Placement update/outcome
Update ID, drive ID, update type, approved message, publication timestamp, visibility classification and author. Named student outcome details must be stored separately with strict access and consent/authorisation evidence; aggregate/anonymised data is the default display model.

## 7. Review and platform entities

- **Review action:** review_id, target_type, target_id, reviewer_id, decision (approve/request correction/reject), reason, timestamp.
- **Uploaded asset:** asset_id, owner_id, storage_reference, file_name, media_type, size, scan_status, visibility, created_at.
- **Notification:** notification_id, recipient_user_id, related_record_type/id, message_type, delivery_status, created_at, delivered_at.
- **Audit log:** audit_id, actor_user_id, action, target_type/id, timestamp, safe metadata; do not store secrets or unnecessary sensitive payloads.
- **Announcement (optional retained feature):** announcement_id, title, body, priority, audience_scope, workflow_status, published_at.

## 8. Relationships and integrity rules

1. Every event belongs to one organising KLE college/branch.
2. Every event creator must have active Principal or approved Professor permission for the target scope.
3. Every student registration references one event and one verified student identity.
4. Team registrations reference one event and one submitting team representative.
5. Registration status transitions are controlled and audited.
6. Every Professor access approval references the approving Principal (or authorised Main Admin exception).
7. Every placement drive belongs to an approved college scope and has a workflow state.
8. Placement visibility checks semester eligibility and staff permissions.
9. Student-identifiable placement outcomes require explicit college authorisation and student consent.
10. Only Published/Approved records are returned to student discovery queries.

## 9. Logical lifecycle states

**Event content:** Draft → Submitted → Needs Correction / Rejected / Approved → Published → Archived.

**Professor access:** Pending → Approved / Rejected → Revoked (if needed).

**Event registration:** Pending → Selected / Not selected; Pending → Cancelled by student. No student cancellation from Selected or Not selected.

**Placement content:** Draft → Submitted for Review → Needs Correction / Rejected / Approved → Published.

## 10. Data access classification

| Data | Student | Principal | Approved Professor | Main Admin |
|---|---|---|---|---|
| Published event content | Read | Read/manage own college | Read/manage authorised scope | Platform-wide |
| Event registration details | Own only | Own college events | Assigned events only | Oversight/authorised |
| Team member details | Own team context | Own college event scope | Assigned event scope | Restricted oversight |
| Draft event content | No | Own college | Own submissions/authorised scope | Platform-wide |
| Professor requests | No | Own college requests | Own request status | Oversight |
| Placement published content | Eligible 5th/6th semester only | Own college | Authorised placement scope | Platform-wide |
| Named placement outcomes | Only if explicitly authorised and consented | Restricted | Restricted | Restricted |

This table is a logical target. Final database policies must implement the approved KLE policy and default-deny access.

## 11. Search and indexing considerations

Candidate indexes include event category, organising college, start date, workflow/event status, placement company, job role, batch, drive status, semester and registration event/student identifiers. Final indexes depend on the selected database and expected data volume. Search must query approved records only and apply role/semester filters before returning data.

## 12. Open database decisions

- Database vendor and hosting.
- Whether Supabase PostgreSQL is selected.
- Authentication provider and identity mapping.
- Physical schema/table names and data types.
- Row-level security or equivalent access policy implementation.
- File storage provider and retention.
- Team registration identity and consent model.
- Registration cancellation and status-transition edge cases.
- Placement result data model and consent evidence.
- Data retention, backup, recovery, audit and deletion policies.

## 13. Summary

This vendor-neutral model adds event registrations, team registrations, Principal-approved Professor access and semester-restricted placement access to the earlier event/placement information model. It is a logical proposal only. Do not generate final SQL or claim Supabase is selected until the database decision is approved.
