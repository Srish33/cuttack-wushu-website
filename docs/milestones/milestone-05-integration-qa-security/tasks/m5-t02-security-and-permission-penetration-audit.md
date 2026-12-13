# M5-T02: Security & Permission Penetration Audit

- **Task ID:** M5-T02
- **Task Title:** Security & Permission Penetration Audit
- **Related Milestone:** Milestone 5: Integration, Security & Quality Assurance
- **Related Requirement IDs:** REQ-QA-02
- **Completion Status:** Not Started

## Objective
Probe all protected endpoints without tokens and with stripped permissions.

## Scope
Implement and verify `Security & Permission Penetration Audit` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M5-T01

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
