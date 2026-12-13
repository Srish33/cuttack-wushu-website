# M3-T05: Association Admin Account Management & Audit Log

- **Task ID:** M3-T05
- **Task Title:** Association Admin Account Management & Audit Log
- **Related Milestone:** Milestone 3: Association Admin Authentication & Permissions
- **Related Requirement IDs:** REQ-SEC-04
- **Completion Status:** Not Started

## Objective
Support password change and security audit trail for administrative mutations.

## Scope
Implement and verify `Association Admin Account Management & Audit Log` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/modules/authentication/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M3-T04

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
