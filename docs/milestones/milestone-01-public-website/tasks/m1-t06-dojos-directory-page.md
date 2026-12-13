# M1-T06: Dojos Directory Page

- **Task ID:** M1-T06
- **Task Title:** Dojos Directory Page
- **Related Milestone:** Milestone 1: Public Visitor Website
- **Related Requirement IDs:** REQ-C1..C3
- **Completion Status:** Completed

## Objective
Build search, location filter, Dojo cards, embedded Google Map preview, #dojo-details-modal, and #dojo-lightbox without instructor names.

## Scope
Implement and verify `Dojos Directory Page` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/modules/visitor/pages/DojosPage.tsx, client/src/modules/visitor/sections/dojos/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M1-T05

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
