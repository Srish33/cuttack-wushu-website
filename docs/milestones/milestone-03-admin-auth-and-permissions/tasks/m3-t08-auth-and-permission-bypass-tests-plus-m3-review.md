# M3-T08: Auth & Permission Bypass Tests + M3 Review

- **Task ID:** M3-T08
- **Task Title:** Auth & Permission Bypass Tests + M3 Review
- **Related Milestone:** Milestone 3: Association Admin Authentication & Permissions
- **Related Requirement IDs:** REQ-M3-QA
- **Completion Status:** Not Started

## Objective
Write Supertest 401/403 permission bypass tests and complete M3 verification.

## Scope
Implement and verify `Auth & Permission Bypass Tests + M3 Review` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/modules/authentication/*.test.ts`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M3-T07

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
