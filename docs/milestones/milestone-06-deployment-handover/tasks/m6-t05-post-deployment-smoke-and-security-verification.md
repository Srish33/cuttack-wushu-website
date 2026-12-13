# M6-T05: Post-Deployment Smoke & Security Verification

- **Task ID:** M6-T05
- **Task Title:** Post-Deployment Smoke & Security Verification
- **Related Milestone:** Milestone 6: Deployment & Handover
- **Related Requirement IDs:** REQ-OPS-05
- **Completion Status:** Not Started

## Objective
Verify public pages, HTTPS, headers, auth, and enquiry submission in production.

## Scope
Implement and verify `Post-Deployment Smoke & Security Verification` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `docs/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M6-T04

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
