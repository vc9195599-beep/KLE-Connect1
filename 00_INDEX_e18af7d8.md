# KLE Campus Events & Placement Platform — Master Documentation Index

| Document control | Value |
|---|---|
| Document ID | KLE-INDEX-000 |
| Version | 2.0 |
| Status | Updated requirements baseline — stakeholder review |
| Intended users | KLE project team, Google AI Studio, designers and developers |
| Last updated | 24 December 2026 |

## 1. Purpose

This index is the entry point and coordination document for the KLE Campus Events & Placement Platform. Read it first, then follow the document order below. These documents specify requirements and design; they are not proof of a deployed or operational system.

## 2. Product summary

A KLE-restricted, multi-college portal for discovering approved technical and cultural events and placement opportunities across participating KLE colleges. Students can view approved event information and register for events hosted by their own or another participating KLE college. Authorised Professors publish and manage event and placement information subject to Principal approval. A Main Admin governs the platform and can manage all functions. Placement opportunities are visible only to eligible 5th- and 6th-semester students.

The first design/build stage may use Google AI Studio's chosen frontend approach and clearly labelled dummy data. The final backend, authentication integration and database are not yet frozen. Supabase is a candidate, not a confirmed selection.

## 3. Required reading order

| Order | File | Authority |
|---:|---|---|
| 1 | `00_INDEX.md` | Scope boundaries, document precedence and AI Studio instructions |
| 2 | `01_Product_Requirements_Document.md` | Product goals, roles, screens and functional requirements |
| 3 | `02_Technical_Requirements_Specification.md` | Frontend prototype, future technical boundaries, quality and security |
| 4 | `03_Database_Design_Document.md` | Vendor-neutral logical data model and open database decision |
| 5 | `04_File_Structure_Document.md` | Proposed feature/module organisation |
| 6 | `05_Architecture_Diagrams.md` | Context, components, access and data flows |
| 7 | `06_Workflow_Document.md` | User journeys, approval and registration workflows |
| 8 | `KLE_Campus_Frontend_Design_Reference_Updated.html` | Visual and screen-level reference |

## 4. Source-of-truth and conflict rules

1. This updated package supersedes conflicting statements in the previously supplied draft package for the requirements explicitly changed here.
2. The PRD is authoritative for product scope, user roles, screens and behaviour.
3. The TRS is authoritative for technical responsibilities and quality/security requirements.
4. The database document is a logical proposal only; it does not select a database vendor.
5. Architecture and workflow documents must reflect the PRD and TRS.
6. Do not silently invent college lists, KLE policies, credentials, event facts, company facts or final technology choices.
7. Mark unresolved items as **Open Decision**. Mark temporary design assumptions as **Prototype Assumption**.
8. If a later stakeholder-approved change conflicts with this package, update every affected document together and record the change.

## 5. Approved product rules

- Access is limited to verified KLE users. Non-KLE users must not access protected pages or data.
- The role hierarchy is **Main Admin → Principal → Professor and Student**. The Main Admin is a separate authority with full platform-wide management access across colleges, users, events, registrations/shortlisting and placement content.
- The Principal is the college-level authority and approves Professor access requests. A Professor cannot publish events or placement information until approved.
- Principal can add, edit and manage events, registrations and shortlisting within the Principal's authorised college scope.
- Approved Professors can add and edit events for their own college, post verified event information hosted by another participating KLE college, and manage registrations/shortlisting within their assigned scope. Editing/managing another college's record requires the relevant authorised scope. They can manage placement-drive information according to the placement workflow.
- Students can browse approved events, view calendars, and register for their own-college and other participating KLE-college events.
- Students cannot create, edit, approve or shortlist events/registrations.
- Only 5th- and 6th-semester students can access placement opportunities. Eligibility must be checked using verified academic profile data, not a self-selected UI value.
- Students can register for multiple events hosted by their own college or another participating KLE college. A student can cancel an event registration only while its status is **Pending**.
- Team registration is supported. One team leader/member submits the team registration; team details and status are visible only to authorised users and the submitting team context.
- Only approved/published events and placement information are visible to students.
- Search and combined filters are required for technical events, cultural events and placements.
- AI Studio frontend prototype data must be labelled **Sample Data**. Do not imply that prototype data is live or persisted.
- Database vendor and final backend architecture are undecided. Supabase may be evaluated later.

## 6. Explicit exclusions / boundaries

Unless separately approved, do not add public non-KLE access, payment processing, attendance tracking, certificate management, public chat/social networking, WhatsApp integration, automatic AI publication, job application submission, or any unrequested external registration service. Event registration is in scope as an internal KLE workflow; job applications are not.

## 7. Placement information model

Placement information includes company overview, job role and description, location, employment type, compensation/stipend where officially supplied, eligibility, assessment/interview stages, schedule, instructions, approved placement-cell contact and approved updates/outcomes. Student access is limited to verified 5th/6th-semester students. Named outcomes require college authorisation and student consent; otherwise use aggregate/anonymised information.

## 8. Security and privacy baseline

- Verify KLE identity before granting access.
- Resolve role, college scope and academic semester from trusted records.
- Enforce permissions in backend/data layer when implemented; hiding buttons is not security.
- Never expose passwords, service keys, private student records or registration numbers publicly.
- Keep event registration information private to the student and authorised Principal/Professor roles.
- Limit team-member details to the minimum required and apply the same access controls.
- Keep placement information and outcomes private to authorised audiences.
- Maintain audit history for approvals, edits, shortlisting and status changes.
- Use only approved contact information on public-to-KLE event/placement detail pages.

## 9. Open decisions

1. Official KLE identity provider and student roster source.
2. Final backend framework and hosting.
3. Final database and storage provider (Supabase is not confirmed).
4. Whether Principal approval is required for each event publication and placement publication, or whether a Principal may delegate publishing approval to a specific authorised reviewer. Until confirmed, keep the review gate and show status clearly.
5. Exact placement eligibility rule for semester 5/6, including academic-year data source and exceptions.
6. Whether team size limits and team member identity fields are required.
7. Registration deadlines, cancellation cut-off and whether a Professor can reopen a cancelled registration.
8. Notification channels and provider.
9. Named placement-outcome disclosure policy and student consent mechanism.
10. Participating KLE colleges/branches and official labels.
11. Data retention, backup, recovery and audit retention periods.

## 10. Instructions for Google AI Studio

1. Read this index and all relevant documents before designing.
2. Treat the updated PRD and role hierarchy as authoritative.
3. Build the frontend prototype only; do not claim backend, database, authentication or approval functionality is live unless actually connected and verified.
4. Use clearly labelled dummy/sample records for layout and interaction demonstration.
5. Build the introduction carousel before sign-in: exactly three cards, left/right navigation and explanatory content.
6. Implement student, Professor, Principal and Main Admin page experiences with role-appropriate navigation.
7. Implement event listing, details, internal registration, registration status, pending-only cancellation, team registration and calendar screens as frontend flows using sample data.
8. Implement placement screens only for 5th/6th-semester student personas; other students must see a clear eligibility message and no placement records.
9. Implement search and combined filters, correct detail routing, working navigation, empty/loading/error/success states and responsive layouts.
10. Do not change the roles or permissions stated in the PRD.
11. Use the specified design tokens and accessible controls.
12. Do not generate code when asked only to review or edit documentation. When asked to build the frontend later, implement only the approved scope and flag unresolved backend-dependent behaviour.

## 11. Change control

Record each approved change with change ID, date, requester/approver, reason, affected requirements/documents, decision and version. Update the PRD, TRS, data model, architecture and workflows together whenever a change affects them.

## 12. Standards and conventions

Use a requirements-document structure aligned with ISO/IEC/IEEE 29148 principles: unique requirement IDs, clear shall-statements, traceability, assumptions and verifiable acceptance criteria. Use C4-inspired architecture views and Mermaid for diagrams. Use consistent terminology and accessible, responsive interface principles. These are documentation conventions, not a claim of formal certification.

## 13. Package summary

The platform is a KLE-only event and placement information portal with a three-card introduction, Main Admin/Principal/Professor/Student roles, approved event publishing, internal individual/team event registration, calendar discovery, and placement access limited to 5th/6th-semester students. Frontend prototyping precedes final backend/database selection.
