# Approved Technology Stack

## 1. Core Stack (MERN + TypeScript)

| Layer | Technology | Version / Notes | Rationale |
| :--- | :--- | :--- | :--- |
| **Language** | **TypeScript (strict mode)** | `^5.x` across `client/` and `server/` | Eliminates runtime contract mismatches between API DTOs, permissions, and React components; satisfies SOP strict type-checking and `server/src/app.ts` architecture. |
| **Frontend UI** | **React + React DOM** | `^19.3.1` (existing in `client/`) | Already installed; matches approved MERN stack. |
| **Routing** | **React Router (`react-router-dom`)** | `^7.x` | Standard client-side routing for all 15+ public visitor pages and future `/admin/*` Association Admin routes. |
| **Styling & Design Tokens** | **Tailwind CSS v3 (`tailwindcss`, `postcss`, `autoprefixer`)** | `^3.4.x` | Stitch `code.html` exports provide a complete Tailwind v3 `tailwind.config` with semantic Light/Dark tokens (`darkMode: 'class'`). Using Tailwind v3 with CSS custom properties in `src/themes/` preserves 1:1 visual fidelity without translation drift. |
| **Build Tool** | **Vite** | `^8.4.0` (existing in `client/`) | Fast HMR and optimised production chunking / route-based code splitting. |
| **Backend Runtime & API** | **Node.js + Express.js** | Node `24.x`, Express `^5.3.0` (existing in `server/`) | Matches existing `server/` setup; Express 5 supports async route error propagation cleanly. |
| **Database & ODM** | **MongoDB + Mongoose** | `^9.13.4` (existing in `server/`) | Matches existing `server/` setup and document model fit for CMS sections, events, achievements, dojos, and gallery albums. |
| **Validation** | **Zod** | `^3.x` | Lightweight schema validation for environment variables (`env.ts`) and Express request payloads (`M2+`) with inferred TypeScript types. |
| **Backend Middleware** | **`cors`, `helmet`, `compression`** | Standard Express security & perf | `cors` already installed; `helmet` adds HTTP security headers; `compression` satisfies SOP Section 11 API response compression requirement. |
| **Password Hashing** | **`bcryptjs`** | `^3.0.3` (existing in `server/`) | Retained for M3 Association Admin authentication. |

## 2. Tooling, Quality & Testing Stack

| Tool | Scope | Purpose |
| :--- | :--- | :--- |
| **ESLint (`eslint`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)** | `client/` & `server/` | Enforces TypeScript, React Hooks, and code quality rules across both packages. |
| **Prettier** | `client/` & `server/` | Uniform code formatting verified in CI (`prettier --check`). |
| **Vitest + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom`** | `client/` | Fast Vite-native unit & component testing. |
| **Vitest + `supertest`** | `server/` | Fast TypeScript API & unit testing without extra Babel/Jest config. |
| **Custom File-Size Validator (`scripts/check-file-size.mjs`)** | All source code files | Enforces the **strict 400-line maximum** across `client/src`, `server/src`, and `scripts/` in `npm run ci`. |
| **`tsx`** | `server/` dev | Runs TypeScript Express server cleanly in development (`nodemon --exec tsx` or `tsx watch`). |

## 3. Intentionally Excluded Complexities

- No Redux / heavy state-management library (React Context + custom hooks + URL search params suffice for visitor pages and modular admin forms).
- No GraphQL, microservices, or message queues (REST APIs + MongoDB repositories fit the scope cleanly).
- No third-party CMS or external auth SaaS in M0–M2.
