# M2-T04: News, Announcements, Events & Sub-Events Models

- **Task ID:** M2-T04
- **Task Title:** News, Announcements, Events & Sub-Events Models
- **Related Milestone:** Milestone 2: Backend & Database Integration
- **Related Requirement IDs:** REQ-E, REQ-F
- **Completion Status:** Not Started

## Objective
Create schemas/repositories for News Articles, Announcements, Events, and linked Sub-Events.

## Scope
Implement and verify `News, Announcements, Events & Sub-Events Models` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/database/models/, repositories/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M2-T03

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
