# M6-T01: Production Environment & Secrets Checklist

- **Task ID:** M6-T01
- **Task Title:** Production Environment & Secrets Checklist
- **Related Milestone:** Milestone 6: Deployment & Handover
- **Related Requirement IDs:** REQ-OPS-01
- **Completion Status:** Not Started

## Objective
Finalise production environment variables, CORS origins, and TLS settings.

## Scope
Implement and verify `Production Environment & Secrets Checklist` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `.env.example, docs/`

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
