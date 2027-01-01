# Cuttack District Wushu Association (CDWA) Website

Official informational, promotional, and CMS-driven web platform for the **Cuttack District Wushu Association**, Odisha, India — built on the **MERN stack with strict TypeScript**.

---

## Technology Stack

- **Frontend (`client/`):** React 19, TypeScript (strict), React Router, Tailwind CSS v3 + CSS design tokens, Vite, Vitest + React Testing Library
- **Backend (`server/`):** Node.js, TypeScript (strict), Express 5, Mongoose 9 (MongoDB), Zod, Helmet, Compression, CORS, Vitest + Supertest
- **Quality & CI:** ESLint, Prettier, TypeScript (`tsc --noEmit`), 400-line file-size enforcement (`scripts/check-file-size.mjs`), GitHub Actions

---

## Repository Structure

```text
cuttack-wushu-website/
├── .github/workflows/ci.yml       # Automated CI running `npm run ci`
├── client/                        # React + TypeScript + Vite SPA
│   ├── public/assets/images/      # Organised static image assets by category
│   └── src/
│       ├── app/                   # Layouts, providers, and router configuration
│       ├── modules/
│       │   ├── visitor/           # Public Visitor pages, sections, hooks, services
│       │   └── association-admin/ # Association Admin CMS boundary (M3–M4)
│       ├── shared/                # Cross-module components, permissions, types, utils
│       ├── themes/                # Design tokens, Light & Dark CSS variables
│       └── styles/                # Tailwind entry & base styles
├── server/                        # Express + TypeScript + Mongoose REST API
│   └── src/
│       ├── config/                # Zod-validated env config & DB connection
│       ├── database/              # Connection, Mongoose models & repositories
│       ├── modules/               # Feature modules (health, association, dojos, etc.)
│       ├── shared/                # Errors, middleware, canonical 129 permissions
│       ├── app.ts                 # Express app factory (testable via Supertest)
│       └── index.ts               # Server startup bootstrap
├── docs/
│   ├── architecture/              # Tech stack, folder structure, system architecture
│   ├── assets/                    # Stitch media asset inventory & missing-asset log
│   ├── decisions/                 # Architectural Decision Records (ADRs)
│   ├── milestones/                # Milestone tracker, acceptance criteria & task files
│   └── requirements/              # Project understanding & ambiguity report
├── scripts/check-file-size.mjs    # Strict <= 400-line source file validator
├── AGENTS.md                      # Mandatory engineering & agent rules
├── DESIGN.md                      # Extracted Google Stitch design system
└── package.json                   # Root scripts & single `npm run ci` gate
```

For detailed directory responsibilities, see [docs/architecture/folder-structure.md](docs/architecture/folder-structure.md).

---

## Local Setup & Execution

### Prerequisites
- Node.js `>= 20` (tested on `v24.x`)
- npm `>= 10`
- MongoDB Atlas URI or local MongoDB instance (required for server DB connection)

### 1. Install Dependencies

```bash
npm install
npm --prefix client install
npm --prefix server install
```

### 2. Configure Environment Variables

Copy the templates and populate local values (never commit `.env` files):

- Root template: `.env.example`
- Server config: copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
  > **Note for restricted/campus DNS networks:** If `mongodb+srv://` fails with `querySrv ECONNREFUSED` in Node.js on Windows, set `DNS_SERVERS=8.8.8.8,1.1.1.1` in `server/.env` (or use a standard `mongodb://` URI).
- Client config: copy `client/.env.example` to `client/.env` if overriding `VITE_API_BASE_URL`.

### 3. Run Development Servers

```bash
# Terminal 1 — Backend API (http://localhost:4000)
npm run dev:server

# Terminal 2 — Frontend Vite Dev Server (http://localhost:5173)
npm run dev:client
```

### 4. Run Full CI Verification

```bash
npm run ci
```

This single command executes:
1. `npm run lint` — ESLint across `server/` and `client/`
2. `npm run format:check` — Prettier formatting verification
3. `npm run typecheck` — Strict TypeScript checks (`tsc --noEmit`)
4. `npm run test` — Vitest automated test suites (API + UI)
5. `npm run check:filesize` — Enforces the strict `<= 400` lines per source file limit
6. `npm run build` — Production builds for both `server/` and `client/`

---

## Key Documentation

- [AGENTS.md](AGENTS.md) — Engineering rules & session checklist
- [DESIGN.md](DESIGN.md) — Google Stitch design tokens, typography & layouts
- [docs/requirements/requirements-and-ambiguities.md](docs/requirements/requirements-and-ambiguities.md) — Scope, ambiguities & 129 permission identifiers
- [docs/assets/asset-inventory.md](docs/assets/asset-inventory.md) — Organised Stitch media inventory
- [docs/milestones/README.md](docs/milestones/README.md) — Milestone plan & progress tracker
