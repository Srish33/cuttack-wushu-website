# M4-T11: CMS-to-Public Integration Tests & M4 Review

- **Task ID:** M4-T11
- **Task Title:** CMS-to-Public Integration Tests & M4 Review
- **Related Milestone:** Milestone 4: Association Admin Dashboard & Content Management
- **Related Requirement IDs:** REQ-M4-QA
- **Completion Status:** Not Started

## Objective
Verify all CRUD + hide/show flows reflect on Visitor routes and pass npm run ci + review.

## Scope
Implement and verify `CMS-to-Public Integration Tests & M4 Review` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/, server/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M4-T10

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
