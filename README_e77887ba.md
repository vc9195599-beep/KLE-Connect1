# KLE Campus Events & Placement Platform — Documentation Package

**Version:** 2.0  
**Status:** Updated requirements baseline for stakeholder review

Start with `00_INDEX.md`. It defines the approved scope, role hierarchy, document order, source-of-truth rules and instructions for Google AI Studio.

## Included documents

1. `00_INDEX.md` — master index and build instructions
2. `01_Product_Requirements_Document.md` — product scope, roles, screens and functional requirements
3. `02_Technical_Requirements_Specification.md` — prototype/future technical boundaries, quality and security
4. `03_Database_Design_Document.md` — vendor-neutral logical data model
5. `04_File_Structure_Document.md` — proposed feature/module structure
6. `05_Architecture_Diagrams.md` — system, role, registration and placement diagrams
7. `06_Workflow_Document.md` — user journeys and workflow diagrams
8. `KLE_Campus_Frontend_Design_Reference_Updated.html` — visual and frontend reference

## Important baseline

- Main Admin and Principal are separate roles.
- Principal approves Professor access.
- Students can register for approved KLE events individually or as a team.
- Student cancellation is allowed only while registration is Pending.
- Principal/authorised Professor manages registrations and shortlisting within scope.
- Placement access is limited to verified 5th- and 6th-semester students.
- Only approved/published events and placement information are visible to students.
- The frontend prototype may use clearly labelled dummy data.
- The final database is not selected. Supabase is only a candidate for later evaluation.

These are requirements and design documents, not implementation code or proof of a deployed platform. Mermaid diagrams can be rendered by Mermaid-compatible viewers. Resolve all Open Decisions with KLE stakeholders before production.
