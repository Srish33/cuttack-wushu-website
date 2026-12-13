# M1-T01: Theme Tokens & ThemeProvider

- **Task ID:** M1-T01
- **Task Title:** Theme Tokens & ThemeProvider
- **Related Milestone:** Milestone 1: Public Visitor Website
- **Related Requirement IDs:** REQ-J3, DESIGN
- **Completion Status:** Completed

## Objective
Implement Light/Dark CSS variables, Tailwind semantic classes, and cdwa-theme persistence.

## Scope
Implement and verify `Theme Tokens & ThemeProvider` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/themes/, client/src/app/providers/ThemeProvider.tsx`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- Previous milestone completion

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
