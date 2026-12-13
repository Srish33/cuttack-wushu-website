# System Architecture

## 1. High-Level Architecture

The system follows a clean modular MERN architecture with strict separation of concerns:

```text
[React + TS SPA (client)]  <-- REST JSON API (/api/v1/...) -->  [Express + TS API (server)]  <-->  [Repositories]  <-->  [MongoDB Atlas]
```

### Frontend Architecture (`client/`)
- **Layouts (`app/layouts/`)**: `PublicLayout` wraps all Visitor routes with the sticky navbar, announcement ticker (where applicable), `<main>` transition container, back-to-top button, Share modal, and global footer.
- **Pages (`modules/visitor/pages/`)**: Thin route compositions assembling modular `sections/` and `shared/components/`.
- **Service Adapter Layer (`modules/visitor/services/`)**: Every visitor page consumes async data hooks/services. In Milestone 1, services return structured, verified initial/placeholder datasets matching the Revised Data Fields schema; in Milestone 2, those same services call REST API endpoints with loading and error states already wired.
- **Theme System (`themes/`)**: Centralised CSS custom properties and Tailwind tokens implementing Stitch Light and Dark modes (`cdwa-theme` in `localStorage`).

### Backend Architecture (`server/`)
- **App Factory (`src/app.ts`)**: Configures `helmet`, `compression`, `cors`, `express.json()`, route mounting, 404 handler, and centralized error middleware. Exporting `createApp()` separately from `index.ts` enables fast `supertest` API testing without binding a TCP port.
- **Environment Validation (`src/config/env.ts`)**: Uses `zod` to validate `PORT`, `MONGODB_URI`, `CLIENT_URI`, and `NODE_ENV` on startup, failing fast with clear diagnostics on invalid config.
- **Domain Modules (`src/modules/`)**: Feature folders (`health`, and in M2+ `association`, `dojos`, `achievements`, `news`, `events`, `gallery`, `contact`, `faqs`, `authentication`).
- **Repository Layer (`src/database/repositories/`)**: Isolates all Mongoose queries, field projections, indexes, and pagination logic.
- **Error Handling (`src/shared/errors/`)**: Typed `AppError` hierarchy (`NotFoundError`, `ValidationError`, `UnauthorizedError`, `ForbiddenError`) mapped to consistent JSON `{ error: { code, message, details? } }` responses.

## 2. Security & Permissions Model

- **Two Roles Only:** `visitor` (public, unauthenticated read + enquiry/question submission) and `association_admin` (authenticated CMS management).
- **Permission-Based Access Control:** All protected backend routes in M3–M4 use `requirePermission(PERMISSIONS.XYZ)` middleware checking the 66 canonical permission strings from the Platform Admin Permission Inventory—never hardcoded role-name checks (`if (user.role === 'admin')`).
- **Input Validation & Sanitisation:** All public POST endpoints (enquiries, FAQ questions) and admin endpoints validate request bodies with Zod schemas before reaching services or database writes.
- **No Secret Leakage:** `.env` files are git-ignored; `.env.example` provides safe templates only.

## 3. Performance & Quality Guardrails

- **400-Line File Limit:** Enforced automatically by `scripts/check-file-size.mjs` inside `npm run ci`.
- **Frontend Bundle Efficiency:** Route-based lazy loading (`React.lazy` + `Suspense`), lazy-loaded images (`loading="lazy"`), and static images served from `client/public/assets/images/` outside JS bundles.
- **Backend Efficiency:** `compression` middleware enabled globally, collection pagination on all list endpoints, field projection, and MongoDB indexes on query/sort fields (M2+).
