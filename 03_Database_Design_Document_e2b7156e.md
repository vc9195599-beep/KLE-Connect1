# KLE Connect — Logical Data Design Document

| Document control | Value |
|---|---|
| Document ID | KLE-DATA-003 |
| Version | 4.0 |
| Status | Finalized vendor-neutral logical proposal for later integration |
| Revision date | 27 December 2026 |
| Database | Not selected; not integrated in current prototype |

## 1. Purpose and boundary

This document describes logical data concepts required by the revised KLE Connect requirements. It is not a physical schema, SQL migration or database selection. The current prototype uses dummy/local data only. Database integration is planned for a later development stage.

## 2. Data design principles

- Model exactly one college; do not introduce College, Branch, campus-scope or multi-tenant entities.
- Model exactly four roles: Main Admin, Principal, Professor and Student.
- Separate account identity, role, onboarding credentials, invitation lifecycle, student profile, content and audit data.
- Use stable internal identifiers. Student college registration number is a unique business identifier, not a password.
- Never store plaintext passwords in application tables.
- Enforce unique student registration numbers and single-use invitation redemption in the eventual database/backend.
- Keep account deactivation distinct from permanent deletion.
- Preserve linked historical records until a retention policy is approved.
- Treat all prototype data as dummy records.

## 3. Conceptual entity relationship diagram

```mermaid
erDiagram
    USER_ACCOUNT ||--o| STUDENT_PROFILE : has
    USER_ACCOUNT ||--o| PROFESSOR_PROFILE : has
    USER_ACCOUNT ||--o| PRINCIPAL_PROFILE : has
    USER_ACCOUNT ||--o{ ROLE_ASSIGNMENT : receives
    USER_ACCOUNT ||--o{ PROFESSOR_INVITATION : generates
    PROFESSOR_INVITATION o|--o| USER_ACCOUNT : activates
    USER_ACCOUNT ||--o{ AUDIT_ACTIVITY : performs
    USER_ACCOUNT ||--o{ EVENT : creates
    EVENT ||--o{ EVENT_REGISTRATION : accepts
    EVENT ||--o{ EVENT_FAQ : documents
    USER_ACCOUNT ||--o{ EVENT_REGISTRATION : submits
    EVENT ||--o{ EVENT_RESULT : records
    USER_ACCOUNT ||--o{ EVENT_RESULT : may_receive
    EVENT ||--o{ EVENT_VIEW : receives
    COMPANY ||--o{ PLACEMENT_RECORD : associated_with
    EVENT_REGISTRATION ||--o| TEAM_REGISTRATION : may_be
    TEAM_REGISTRATION ||--o{ TEAM_MEMBER : contains
    USER_ACCOUNT ||--o{ PLACEMENT_RECORD : creates
    USER_ACCOUNT ||--o{ APPLICATION_ERROR : may_trigger
    USER_ACCOUNT ||--o{ LOGIN_ACTIVITY : produces
```

A `USER_ACCOUNT` represents one account in the single-college platform. The role model must prevent creation of roles outside the four approved values.

## 4. Core entities

### 4.1 User account

| Attribute | Description |
|---|---|
| user_id | Stable internal identifier |
| full_name | Account display name |
| email | Email address; uniqueness/verification policy is Open Decision |
| role | Main Admin / Principal / Professor / Student |
| account_status | Pending Activation / Active / Deactivated / Suspended, as applicable |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |
| deactivated_at | Optional deactivation timestamp |
| activated_at | Optional activation timestamp |

Authentication secrets must be managed by a selected identity provider or secure authentication service. Do not store plaintext passwords.

### 4.2 Student profile

| Attribute | Description |
|---|---|
| user_id | One-to-one reference to User Account |
| college_registration_number | Required unique student identifier |
| course | Required course |
| academic_semester | Optional/current academic value if retained for placement eligibility |
| phone_number | Optional restricted field if needed by preserved event registration |
| profile_updated_at | Last update timestamp |

The college registration number must be unique across the one college. The exact normalisation rule (case, spaces, punctuation) is an Open Decision. Do not create branch or college foreign keys.

### 4.3 Professor profile

| Attribute | Description |
|---|---|
| user_id | One-to-one reference to User Account |
| official_email | Official email supplied during onboarding |
| staff_id | Optional staff identifier |
| activated_by_invitation_id | Invitation that activated this account |
| activated_at | Activation timestamp |

### 4.4 Principal profile

| Attribute | Description |
|---|---|
| user_id | One-to-one reference to User Account |
| activation_credential_id | Reference to the one-time activation credential record, if stored |
| activated_at | Activation timestamp |

### 4.5 Role assignment

| Attribute | Description |
|---|---|
| assignment_id | Stable identifier |
| user_id | Account receiving role |
| role | One of the four approved roles |
| status | Active / Revoked |
| assigned_by | Authorised actor |
| assigned_at | Timestamp |
| revoked_at | Optional timestamp |

The logical model may retain role history, but the active account role must resolve to one of the four roles. Role-change governance and whether multiple historical assignments are required are Open Decisions.

### 4.6 Principal activation credential

| Attribute | Description |
|---|---|
| credential_id | Stable identifier |
| credential_digest | Securely stored digest/reference; never plaintext in production |
| status | Unused / Redeemed / Expired / Revoked |
| created_by | Main Admin |
| created_at | Timestamp |
| expires_at | Open policy value |
| redeemed_by | Principal account ID, after redemption |
| redeemed_at | Timestamp |

The credential is provisioned privately by Main Admin for Principal activation through Professor Sign In. Format, expiry, delivery and recovery are Open Decisions.

### 4.7 Professor invitation

| Attribute | Description |
|---|---|
| invitation_id | Stable identifier |
| code_digest | Secure digest/reference; do not persist plaintext in production |
| generated_by | Principal account ID |
| intended_email | Optional official email binding; policy Open Decision |
| status | Unused / Redeemed / Expired / Revoked |
| created_at | Generation timestamp |
| expires_at | Expiry timestamp; duration Open Decision |
| redeemed_by | Professor account ID; nullable until redeemed |
| redeemed_at | Redemption timestamp |
| revoked_by | Principal account ID, if revoked |
| revoked_at | Optional timestamp |

A unique invitation may activate one Professor account only. Redemption must be transactional in production to prevent race-condition reuse. A revoked/expired/redeemed invitation cannot be redeemed.

## 5. Event and registration entities

### 5.1 Event

| Attribute | Description |
|---|---|
| event_id | Stable event identifier |
| category | Technical / Cultural |
| event_name | Event title |
| organising_college_details | Approved organiser/college display details for this event; plain event attribute, not a college directory or tenant relation |
| description | Event description |
| poster_asset_reference | Poster file reference |
| event_start_at / event_end_at | Date/time |
| venue | Location within the single-college context or external venue text |
| eligibility | Approved eligibility text |
| participation_instructions | Instructions |
| registration_deadline | Approved registration deadline |
| submission_deadline | Approved submission deadline, if applicable |
| registration_url | Approved registration link, if applicable |
| contact_details | Approved contact details |
| created_by | Principal or Professor |
| workflow_status | Draft / Submitted / Needs Correction / Approved / Published / Rejected / Archived |
| event_status | Upcoming / Ongoing / Completed / Cancelled / Postponed |
| created_at / updated_at | Timestamps |

There is no college entity, multi-college relation or branch identifier. The organiser details field is descriptive event content only. Editing and publishing permissions remain separate.

### 5.2 Event registration

| Attribute | Description |
|---|---|
| registration_id | Stable identifier |
| event_id | Related event |
| student_user_id | Registering student |
| registration_type | Individual / Team |
| registration_status | Pending / Selected / Not selected / Cancelled |
| registered_at | Timestamp |
| cancelled_at | Optional timestamp |

Existing individual registration details may include name, phone, college registration number and semester snapshots where required. Data minimisation and exact snapshot requirements remain subject to confirmation. Event-registration rows must be retained after account deactivation/deletion. Before production integration, decide whether the student foreign key is preserved through soft deletion, set nullable with a minimal historical snapshot, or handled by another approved retention method; do not cascade-delete the registration row.

### 5.3 Event FAQ

| Attribute | Description |
|---|---|
| faq_id | Stable identifier |
| event_id | Related event |
| question | Approved event-related question |
| answer | Approved response |
| approval_status | Draft / Approved / Rejected |
| created_at / updated_at | Timestamps |

AI Event Assistance may use only approved FAQ rows associated with approved/published events.

### 5.4 Team registration and member

Team registration retains team name, leader, submitter, status and timestamp. Team members are linked through a child entity. Team size, member identity, consent and visibility rules are Open Decisions. Do not expose a public team directory.

## 6. Placement entities

### 6.1 Company

| Attribute | Description |
|---|---|
| company_id | Stable company identifier |
| company_name | Verified company name |
| logo_asset_reference | Reference to genuine verified logo asset; nullable until verified |
| logo_source/verification_note | Asset provenance and verification evidence |
| hiring_through_college_verified | Boolean/status indicating approved evidence of hiring through the college |
| verification_status | Pending / Verified / Rejected / Retired |
| verified_by / verified_at | Authorised verification metadata |
| created_at / updated_at | Timestamps |

Do not add a company to the placement logo carousel unless its identity, logo asset and college hiring association are verified. The “top five” ordering metric/source is an Open Decision. If fewer than five are verified, show only the verified set.

### 6.2 Placement record

| Attribute | Description |
|---|---|
| placement_id | Stable identifier |
| company_id | Reference to Company; company name is rendered from verified Company data |
| company_overview | Approved overview |
| job_role | Role title |
| required_technical_skills | Approved required technical skills |
| required_non_technical_skills | Approved required non-technical skills |
| job_description | Description |
| location | Job location |
| employment_type | Employment type |
| compensation | Officially supplied compensation/stipend, if any |
| eligibility | Eligibility text |
| recruitment_date | Verified recruitment date, if known |
| application_deadline | Verified application deadline, if known |
| application_information | Approved application instructions |
| application_url | Approved external or internal application link |
| hiring_stages | Assessment/interview stages |
| schedule | Drive schedule |
| instructions | Additional instructions |
| contact_details | Approved placement contact |
| created_by | Principal or Professor |
| workflow_status | Draft / Submitted / Needs Correction / Approved / Published / Rejected / Archived |
| created_at / updated_at | Timestamps |

Placement eligibility may use the inherited semester 5/6 rule. The trusted academic data source and exceptions are Open Decisions. Do not create branch or college eligibility dimensions.

## 7. Event results, announcements and view tracking

### 7.1 Event result

| Attribute | Description |
|---|---|
| result_id | Stable result identifier |
| event_id | Related event |
| student_user_id | Nullable student reference where individual result |
| team_registration_id | Nullable team reference where team result |
| result_type | Finalist / Winner / Achievement, using approved vocabulary |
| position | First / Second / Third or another explicitly approved event result value |
| result_description | Approved result text |
| approval_status | Draft / Submitted / Approved / Rejected |
| approved_by / approved_at | Approval metadata |
| created_at / updated_at | Timestamps |

A result must be linked to its event and, where applicable, the student or team record. Winner/position announcements must use only Approved result rows. The meaning and ordering of “First finalist / First Place” wording requires confirmation. Historical event results must remain even if the account is deactivated or deleted; the production policy must decide whether the user reference is retained, anonymised or nulled while keeping an approved display snapshot.

### 7.2 Announcement

| Attribute | Description |
|---|---|
| announcement_id | Stable identifier |
| category | Upcoming Events / Important Updates / Winners and Achievements |
| source_record_type / source_record_id | Related approved event, placement or event-result record |
| title / message_summary | Generated/display text derived from source facts |
| event_datetime_or_deadline | Relevant approved date/time |
| display_status | Active / Expired / Removed / Draft |
| priority | Source-derived urgency/order value; exact ranking policy Open Decision |
| target_url | Internal detail route or approved external link |
| created_by / updated_by | Authorised editor metadata where manually curated |
| created_at / updated_at | Timestamps |

Announcement rows are generated dynamically from approved source records. Store source linkage and lifecycle metadata; do not hardcode ticker strings as the source of truth. Duplicate suppression and expiry are derived from source record identity/status/date.

### 7.3 Announcement source linkage

The `source_record_type` and `source_record_id` pair identifies exactly one approved source record type (Event, PlacementRecord or EventResult). Treat this as a logical polymorphic reference and validate the target record and its approval/publication state before display. A separate join entity is not required unless the selected database implementation needs one.

### 7.4 Event view

| Attribute | Description |
|---|---|
| view_id | Stable view event identifier |
| event_id | Viewed event |
| viewer_user_id | Nullable authenticated user reference; anonymous identifier only if approved |
| viewed_at | Timestamp |
| view_session_reference | Privacy-minimised session reference |

Most-viewed event analytics require event-view tracking. Tracking policy, anonymous view counting, consent and retention are Open Decisions. If no valid view data exists, the dashboard must state that the metric is unavailable.

## 8. AI and error monitoring entities

| Entity | Key fields / purpose |
|---|---|
| AIInteractionLog | interaction_id, feature_type (exactly Event Assistance / Placement Drive Assistance / Announcement), actor_user_id if authenticated, timestamp, source_record_refs, outcome, failure_code, simulated_flag; avoid storing full sensitive prompts by default |
| ApplicationError | error_id, timestamp, affected_role, affected_functionality, category, severity, description_summary, status (Open / In Progress / Resolved / Dismissed), related_operation_id, simulated_flag |
| FailedOperation | operation_id, actor_id, affected_role, functionality, action, timestamp, outcome, failure_reason, severity/status where applicable |

AIInteractionLog is an operational/diagnostic record, not a fourth AI feature. It must not store unnecessary student personal data or unrestricted prompt contents.

## 9. Monitoring, analytics and audit entities

The prototype uses local dummy records. These logical entities describe future data requirements only.

| Entity | Key fields / purpose |
|---|---|
| AnalyticsSnapshot | snapshot_id, metric_key, metric_value, period_start, period_end, generated_at; sample metrics and usage summaries |
| LoginActivity | activity_id, user_id if known, timestamp, outcome, failure_reason_code; failed login simulation |
| ApplicationError | error_id, timestamp, category, severity, message_summary, related_operation_id, simulated_flag |
| FailedOperation | operation_id, actor_id, action, timestamp, outcome, failure_reason |
| AuditActivity | audit_id, actor_id, action, target_type, target_id, timestamp, summary, simulated_flag |
| PlatformSetting | setting_id, key, value/reference, updated_by, updated_at; no secrets in frontend |
| EventActivity | activity_id, event_id, action, actor_id, timestamp |

Production logs must avoid unnecessary sensitive data. Actual monitoring data must be distinguishable from prototype simulation.

## 10. Account lifecycle and deletion semantics

- Deactivation changes account status and blocks access; it does not erase the account record.
- Permanent student deletion is authorised only to Principal.
- Main Admin and Professor must be denied permanent student deletion.
- Permanent deletion requires confirmation.
- The prototype must preserve historical event registrations, audit activities and linked records rather than silently cascading deletion.
- Production retention, anonymisation, referential integrity, backup and deletion handling require an approved policy before implementation.

## 11. Constraints and indexes for future implementation

1. Unique constraint on normalised `college_registration_number`.
2. Unique invitation code digest.
3. Transactional single-use redemption of invitations.
4. Role value constrained to the four approved roles.
5. Account status and invitation status constrained to documented enumerations.
6. Foreign-key integrity for events, registrations, invitations and audit references.
7. Access policies enforcing role/action permissions server-side.
8. No College or Branch entity and no multi-tenant key.

## 12. Open data decisions

- Student registration-number normalisation.
- Email uniqueness and verification.
- Course value catalogue and semester source.
- Principal activation credential format, expiry and recovery.
- Invitation expiry, email binding, reissue and audit policy.
- Retention/anonymisation of event registrations after permanent account deletion.
- Audit/log retention and sensitive-field minimisation.
- Database vendor, schema types, storage and production access-policy implementation.
- Event-result vocabulary, winner/finalist labels, approval authority and whether a result is individual/team.
- Announcement creation/edit/removal permissions, approval workflow and urgency-ranking rules.
- Verified company-logo source, hiring-through-college evidence, “top five” ranking metric and asset ownership/maintenance.
- Event-view tracking consent, anonymous view handling, privacy and retention policy.
- AI interaction log retention, redaction and diagnostic access permissions.
