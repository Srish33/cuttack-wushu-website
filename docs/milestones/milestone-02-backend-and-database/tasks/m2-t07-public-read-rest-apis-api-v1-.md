# M2-T07: Public Read REST APIs (/api/v1/...)

- **Task ID:** M2-T07
- **Task Title:** Public Read REST APIs (/api/v1/...)
- **Related Milestone:** Milestone 2: Backend & Database Integration
- **Related Requirement IDs:** REQ-API-GET
- **Completion Status:** Not Started

## Objective
Implement paginated, filtered public GET endpoints with cache headers and response compression.

## Scope
Implement and verify `Public Read REST APIs (/api/v1/...)` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/modules/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M2-T06

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
