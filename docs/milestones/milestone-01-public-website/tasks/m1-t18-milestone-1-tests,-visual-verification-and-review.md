# M1-T18: Milestone 1 Tests, Visual Verification & Review

- **Task ID:** M1-T18
- **Task Title:** Milestone 1 Tests, Visual Verification & Review
- **Related Milestone:** Milestone 1: Public Visitor Website
- **Related Requirement IDs:** REQ-M1-QA
- **Completion Status:** Completed

## Objective
Write component/route tests, verify Light/Dark & mobile responsiveness, pass npm run ci and fresh-agent review.

## Scope
Implement and verify `Milestone 1 Tests, Visual Verification & Review` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M1-T17

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
