# M1-T14: Gallery Page (Photos & Videos)

- **Task ID:** M1-T14
- **Task Title:** Gallery Page (Photos & Videos)
- **Related Milestone:** Milestone 1: Public Visitor Website
- **Related Requirement IDs:** REQ-G1..G3
- **Completion Status:** Completed

## Objective
Build edge-to-edge Photo Journal stage, #photo-lightbox, albums grid, and YouTube videos section + #video-modal.

## Scope
Implement and verify `Gallery Page (Photos & Videos)` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `client/src/modules/visitor/pages/GalleryPage.tsx, client/src/modules/visitor/sections/gallery/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
4. Run `npm run ci` after completion.

## Dependencies
- M1-T13

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
