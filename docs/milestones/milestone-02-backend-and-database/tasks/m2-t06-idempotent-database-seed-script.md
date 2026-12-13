# M2-T06: Idempotent Database Seed Script

- **Task ID:** M2-T06
- **Task Title:** Idempotent Database Seed Script
- **Related Milestone:** Milestone 2: Backend & Database Integration
- **Related Requirement IDs:** REQ-SEED
- **Completion Status:** Not Started

## Objective
Create seed runner populating verified CDWA content and clearly marked placeholder data.

## Scope
Implement and verify `Idempotent Database Seed Script` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/database/seed/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M2-T05

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
