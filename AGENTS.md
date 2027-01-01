# AGENTS.md — Engineering & Architecture Rules

**MANDATORY:** Read this file at the beginning of every development session before planning or modifying code.

---

## 1. Project Overview

- **Project:** Official Website of the **Cuttack District Wushu Association (CDWA)**, Odisha, India.
- **Nature:** Informational, promotional, and CMS-managed website.
- **Out of Scope (Never Add):** Student management, attendance tracking, fee collection, online athlete registration/payments, tournament bracket/scoring software, or dojo operations software.
- **User Roles & Permissions:**
  - There is a platform admin who can do everything (holds every permission).
  - Association admins can create custom-named roles for their team; role names are theirs to choose.
  - A role is data: a record with a name and a list of permission names (`PermissionIdentifier` values from `shared/permissions/`, §6).
  - Code checks permissions only, never role names — no role-name branching in application logic; authorization is `hasPermission(user, PERMISSIONS.X)` / `requirePermission(...)` (§6). Unauthenticated visitors simply have no permissions beyond the public endpoints.

---

## 2. Technology Stack

- **Frontend (`client/`):** React 19, TypeScript (strict), React Router, Tailwind CSS v3 + CSS theme variables, Vite, Vitest + React Testing Library.
- **Backend (`server/`):** Node.js, TypeScript (strict), Express 5, Mongoose 9 (MongoDB), Zod validation, Helmet, Compression, CORS, Vitest + Supertest.
- **Quality & CI:** ESLint, Prettier, `tsc --noEmit`, `scripts/check-file-size.mjs`, GitHub Actions (`npm run ci`).

---

## 3. Folder Architecture & Boundaries

- **Frontend (`client/src/`):**
  - `app/` — `layouts/`, `providers/`, `router/`. Keep layouts separate from page content.
  - `modules/visitor/` — Public visitor `pages/`, `components/`, `sections/`, `hooks/`, `data/`, `services/`, `types/`.
  - `modules/association-admin/` — Admin `pages/`, `components/`, `sections/`, `hooks/`, `services/`, `types/` (M3–M4).
  - `shared/` — Cross-module `components/`, `hooks/`, `utils/`, `constants/`, `permissions/`, `types/`. Never duplicate components across modules.
  - `themes/` — `tokens/`, `light/`, `dark/`, `index.ts`. All theme configuration and CSS variables live here.
- **Backend (`server/src/`):**
  - `modules/` — Feature modules (`health`, `authentication`, `association`, `dojos`, `achievements`, `news`, `events`, `gallery`, `contact`, `faqs`).
  - `database/` — `connection/`, `models/`, `repositories/`. **All Mongoose queries must stay inside `repositories/`.**
  - `shared/` — `permissions/`, `middleware/`, `errors/`, `utils/`.
  - `config/` — Environment validation (`env.ts`) and adapters.
  - `app.ts` & `index.ts` — Express app factory separated from TCP server startup.
- **Service architecture (frontend):** One service per content area under `modules/visitor/services/`, exposing list and by-slug fetch functions. Only files inside `services/` may import from `data/`; pages and components must consume content exclusively through services. **Single source of truth:** Every shared piece of information must have one authoritative data source, and every consumer must retrieve it from that source (e.g. the footer and Contact page read the same secretary contact details from contact content) — never duplicate data.

---

## 4. Strict File Size Limit (400 Lines)

- **NO source code file may exceed 400 lines** (`.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.css`).
- Target **150–250 lines** per file; refactor/split before approaching 350 lines.
- Never bypass the limit by minifying, removing formatting, or stuffing unrelated helpers into other files.
- Verified automatically by `npm run check:filesize` inside `npm run ci`.

---

## 5. Component & Coding Standards

- Break pages into small, single-responsibility sections and reusable components; avoid monolithic page files and prop drilling.
- Keep business logic and API adapters out of presentational components.
- **Content separation:** Components must contain no hardcoded content — no literal sentences, headings, image paths, or link lists in JSX. All content lives in `modules/visitor/data/` and reaches pages through a service. All new components and pages must follow this content-management architecture: never hardcode user-facing text, headings, labels, descriptions, or image paths inside page components, even when creating entirely new designs.
- Zero hardcoded colour values scattered in components; use design tokens / Tailwind semantic theme classes (`DESIGN.md` and `src/themes/`). Always use semantic colour classes mapped to theme tokens; never introduce paired `light-*` and `dark:*` classes. Shared components must use the existing theme variables — never hardcoded hexadecimal colours — and every UI change must be verified in both light and dark modes.
- **Navigation integrity:** Every section navigation link must point to a valid ID belonging to its intended section. Never leave broken, missing, or incorrectly assigned section IDs.
- Avoid unnecessary dependencies, dead code, unused imports, or duplicated logic.
- Comment **why**, not **what**.
- Never commit `.env` files or real credentials; keep `.env.example` updated.

---

## 6. Security & Permissions Rules

- **Always check permissions, NEVER role names:**
  - Forbidden: `if (user.role === 'admin')`
  - Required: `hasPermission(user, PERMISSIONS.NEWS_ARTICLES_CREATE)` / `requirePermission(...)`
- Use the exact 129 permission identifiers from `shared/permissions/` (derived from the latest Platform Admin Permission Inventory).
- **Permission source of truth:** `server/src/shared/permissions/permissions.ts` is authoritative. The client copy (`client/src/shared/permissions/permissions.ts`) must mirror it identifier-for-identifier. Always modify the server file first, synchronize the client file if necessary, then run `npm run ci` — its `check:permissions` step (`scripts/check-permissions.mjs`) fails on any missing, additional, duplicate, or mismatched identifier.
- Enforce authorization on the backend for every protected route; frontend guards are UX-only.
- Validate all inputs with Zod on the backend before persistence.
- **Form field limits:** Every form field must have an appropriate `maxLength` (frontend limits live in `FORM_FIELD_LIMITS` in `validateForms.ts`). The backend must enforce exactly the same limits through server-side Zod validation — frontend limits are UX-only.
- **Privacy rule (Dojos):** Never display instructor/coach names on public Dojo cards, modals, or detail views.

---

## 7. Design System & Stitch Asset Integrity

- Follow `DESIGN.md` (extracted from Google Stitch) for colours, Light/Dark modes, `Oswald` + `Inter` typography, spacing, borders, and layouts.
- Store all static images in `client/public/assets/images/<category>/` separated from React source code; never embed large images in source files.
- **Never fabricate:** association history, athlete names, medal counts, achievements, dojo addresses, phone numbers/emails, championship records, or official names. Use clearly labelled placeholders where verified facts are unavailable.
- **Image authenticity:** Never present illustrative/AI-generated Stitch visuals as genuine historical CDWA photographs, and never silently substitute missing assets (`docs/assets/asset-inventory.md`).
- **Image optimisation:** All photos must be WebP, under 150 KB (hero images under 250 KB), and rendered with explicit `width` and `height` attributes. The first image on each page must use `fetchPriority="high"` (remaining images stay lazy-loaded per §8).
- **No unused images:** Every image file in the repository must be used by the site; delete unused images rather than keeping them.

---

## 8. Performance Standards

- Support lazy-loaded routes (`React.lazy`) and lazy-loaded images (`loading="lazy"`).
- Enable backend HTTP `compression` and `helmet`.
- Paginate collection endpoints, project required fields only, avoid queries inside loops, and index searched/sorted MongoDB fields (M2+).

---

## 9. Git Workflow, Testing & Milestone Verification

- **Branches:** Never commit or push directly to `main`. Work on milestone/feature branches (e.g., `milestone-0/project-foundation`, `milestone-1/public-website`) and merge via review/PR.
- **Commit messages:** Make small, focused commits using short conventional commit messages (e.g. `feat: add gallery albums`). Use correct verb forms — "Implement", never "Implementated".
- **Repository hygiene:** Never add ZIP archives, design exports, browser debug dumps, or unnecessary generated files to the repository. Keep large design reference files (e.g. Stitch exports) in Google Drive instead of the repository.
- **Pull requests:** Maintain one pull request per milestone. Never merge before `npm run ci` passes and a fresh-agent review is complete (see Milestone Cycle below).
- **Single CI Gate:** `npm run ci` must pass before any review or merge:
  1. `npm run lint`
  2. `npm run format:check`
  3. `npm run typecheck`
  4. `npm run test`
  5. `npm run check:filesize`
  6. `npm run check:images`
  7. `npm run check:permissions`
  8. `npm run build`
- **Milestone Cycle:** Build -> Run `npm run ci` -> Fresh-agent review (Must Fix / Should Fix / Notes) -> Test as every relevant role across Desktop & Mobile viewports -> Fix & repeat -> Merge & Demo before starting the next milestone.
- Whenever the same correction is required twice, add a permanent rule to this file.
