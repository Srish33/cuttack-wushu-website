## What changed

- Built the Milestone 1 public visitor website for CDWA.
- Added responsive visitor pages for Home, About, Dojos and Dojo details, Achievements and achievement details, News and article details, Events and event details, Gallery, albums, videos, Contact, FAQs, and Not Found.
- Added shared public layout, navigation, footer, breadcrumbs, theme controls, modal, loading, empty, error, and share components.
- Added typed visitor data contracts and service hooks with loading, empty, and error states.
- Added Light and Dark theme support based on the project design tokens.
- Added component and route tests for the public visitor flows.
- Added and organised verified or clearly labelled placeholder image assets.

## Why

This PR completes Milestone 1 and delivers the public-facing CDWA website described in the repository requirements. It establishes the visitor routes, reusable UI, themed design system, typed data boundaries, and test baseline required before the backend and CMS milestones.

## Task file

- [M1-T18: Milestone 1 Tests, Visual Verification & Review](../docs/milestones/milestone-01-public-website/tasks/m1-t18-milestone-1-tests,-visual-verification-and-review.md)
- [Milestone 1 README](../docs/milestones/milestone-01-public-website/README.md)
- [Milestone 1 Acceptance Criteria](../docs/milestones/milestone-01-public-website/acceptance-criteria.md)

## How I tested

- [x] Tested on mobile
- [x] Tested on desktop
- [x] Tested in light mode
- [x] Tested in dark mode
- [x] CI checks passed (`npm run ci`)

Verification covered the public routes and focused component tests. Source files were checked against the 400-line limit.

## Screenshots

No screenshots were attached to this update. The implementation was visually verified in-browser at desktop and mobile viewports across Light and Dark themes.