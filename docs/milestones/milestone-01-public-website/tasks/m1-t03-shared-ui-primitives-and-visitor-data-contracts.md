# M1-T03: Shared UI Primitives & Visitor Data Contracts

- **Task ID:** M1-T03
- **Task Title:** Shared UI Primitives & Visitor Data Contracts
- **Related Milestone:** Milestone 1: Public Visitor Website
- **Related Requirement IDs:** REQ-GLOBAL
- **Completion Status:** Completed

## Objective
Build Breadcrumbs, LoadingState, ErrorState, EmptyState, ModalDialog, YouTubeEmbed, and visitor types/services.

## Scope
Implement and verify `Shared UI Primitives & Visitor Data Contracts` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/shared/components/, client/src/modules/visitor/services/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M1-T02

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
