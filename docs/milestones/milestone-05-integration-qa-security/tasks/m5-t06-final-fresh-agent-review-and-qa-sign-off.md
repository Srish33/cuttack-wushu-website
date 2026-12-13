# M5-T06: Final Fresh-Agent Review & QA Sign-Off

- **Task ID:** M5-T06
- **Task Title:** Final Fresh-Agent Review & QA Sign-Off
- **Related Milestone:** Milestone 5: Integration, Security & Quality Assurance
- **Related Requirement IDs:** REQ-QA-06
- **Completion Status:** Not Started

## Objective
Execute independent reviewer checklist and resolve all Must Fix / Should Fix items.

## Scope
Implement and verify `Final Fresh-Agent Review & QA Sign-Off` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `docs/milestones/milestone-05-integration-qa-security/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M5-T05

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
