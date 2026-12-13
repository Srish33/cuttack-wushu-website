# M0-T13: Configure ESLint & Prettier

- **Task ID:** M0-T13
- **Task Title:** Configure ESLint & Prettier
- **Related Milestone:** Milestone 0: Project Foundation, Documentation & Architecture
- **Related Requirement IDs:** REQ-M0-13
- **Completion Status:** Completed

## Objective
Configure unified ESLint flat configs and Prettier rules across client and server.

## Scope
Implement and verify `Configure ESLint & Prettier` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/eslint.config.js, server/eslint.config.js, .prettierrc.json`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M0-T12

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
