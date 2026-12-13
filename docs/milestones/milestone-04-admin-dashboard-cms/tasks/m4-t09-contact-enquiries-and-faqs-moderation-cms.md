# M4-T09: Contact Enquiries & FAQs Moderation CMS

- **Task ID:** M4-T09
- **Task Title:** Contact Enquiries & FAQs Moderation CMS
- **Related Milestone:** Milestone 4: Association Admin Dashboard & Content Management
- **Related Requirement IDs:** REQ-H, REQ-I
- **Completion Status:** Not Started

## Objective
Manage Contact Info/Map/Social/Form config, view/delete Enquiries, manage FAQs and approve/delete Visitor Questions.

## Scope
Implement and verify `Contact Enquiries & FAQs Moderation CMS` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/modules/association-admin/, server/src/modules/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M4-T08

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
