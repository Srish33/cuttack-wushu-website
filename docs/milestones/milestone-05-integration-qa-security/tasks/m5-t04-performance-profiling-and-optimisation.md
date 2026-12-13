# M5-T04: Performance Profiling & Optimisation

- **Task ID:** M5-T04
- **Task Title:** Performance Profiling & Optimisation
- **Related Milestone:** Milestone 5: Integration, Security & Quality Assurance
- **Related Requirement IDs:** REQ-QA-04
- **Completion Status:** Not Started

## Objective
Audit bundle sizes, lazy routes, image weights, compression, and MongoDB query plans.

## Scope
Implement and verify `Performance Profiling & Optimisation` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/, server/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M5-T03

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
