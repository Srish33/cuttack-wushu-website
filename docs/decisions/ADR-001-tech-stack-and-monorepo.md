# ADR-001: TypeScript Monorepo Workspaces, Tailwind v3 Design Tokens & Two-Phase Visitor-First Delivery

- **Status:** Accepted
- **Date:** 2026-12-13

## Context
The repository started with minimal JavaScript scaffolds (`client/` with Vite + React 19 `.jsx` + `oxlint`, `server/` with Express 5 `.js` + Mongoose 9). The project specifications require TypeScript strict mode, React Router, Tailwind-based Google Stitch fidelity, a single `npm run ci` command, a strict 400-line file limit, and Milestone 1 delivery of the public visitor website before backend/auth CMS milestones.

## Decisions
1. **NPM Workspaces (`client` and `server`)**: Root `package.json` coordinates `npm run dev`, `npm run build`, `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run check:filesize`, and `npm run ci` across both packages with a single CI command.
2. **Strict TypeScript on Both `client/` and `server/`**: Migrate existing `.jsx`/`.js` starter files to `.tsx`/`.ts` in Milestone 0 so `tsc --noEmit` guards shared permission identifiers, DTOs, and component props.
3. **Tailwind CSS v3 with CSS Variables in `client/src/themes/`**: Matches Stitch's exported `tailwind.config` (`darkMode: 'class'`, semantic light/dark color tokens, font families, and spacing scales) directly without breaking utility semantics.
4. **Vitest + Supertest + Testing Library**: Uniform, fast TypeScript testing runner across both workspaces.

## Consequences
- Slightly more M0 setup work (converting starter files and installing Tailwind/TS/ESLint/Prettier/Vitest), resulting in a clean, strictly verified foundation before any feature code is written.
