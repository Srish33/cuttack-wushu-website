# M3-T04: Backend Permission Authorization Middleware

- **Task ID:** M3-T04
- **Task Title:** Backend Permission Authorization Middleware
- **Related Milestone:** Milestone 3: Association Admin Authentication & Permissions
- **Related Requirement IDs:** REQ-PERM-01
- **Completion Status:** Not Started

## Objective
Implement requirePermission(...) checking the 66 canonical permission identifiers.

## Scope
Implement and verify `Backend Permission Authorization Middleware` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/shared/middleware/requirePermission.ts`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M3-T03

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
