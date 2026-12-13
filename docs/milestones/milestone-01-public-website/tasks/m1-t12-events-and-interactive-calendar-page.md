# M1-T12: Events & Interactive Calendar Page

- **Task ID:** M1-T12
- **Task Title:** Events & Interactive Calendar Page
- **Related Milestone:** Milestone 1: Public Visitor Website
- **Related Requirement IDs:** REQ-F1, REQ-F3
- **Completion Status:** Completed

## Objective
Build kick hero, interactive monthly calendar derived from event dates, selected-date fixture panel, and upcoming/past/category filters.

## Scope
Implement and verify `Events & Interactive Calendar Page` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/modules/visitor/pages/EventsPage.tsx, client/src/modules/visitor/sections/events/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M1-T11

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
