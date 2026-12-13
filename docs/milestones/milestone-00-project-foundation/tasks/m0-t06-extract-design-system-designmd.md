# M0-T06: Extract Design System (DESIGN.md)

- **Task ID:** M0-T06
- **Task Title:** Extract Design System (DESIGN.md)
- **Related Milestone:** Milestone 0: Project Foundation, Documentation & Architecture
- **Related Requirement IDs:** REQ-M0-06
- **Completion Status:** Completed

## Objective
Extract light/dark color tokens, Oswald/Inter typography, spacing, radii, and component specs.

## Scope
Implement and verify `Extract Design System (DESIGN.md)` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `DESIGN.md`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M0-T05

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
