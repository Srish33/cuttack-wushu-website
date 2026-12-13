# Repository Folder Structure & Directory Responsibilities

```text
cuttack-wushu-website/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Single CI workflow running `npm run ci`
├── client/                        # React + TypeScript + Vite frontend
│   ├── public/
│   │   └── assets/
│   │       └── images/            # Organised static image assets (separated from src)
│   │           ├── logo/
│   │           ├── association/
│   │           ├── wushu/
│   │           ├── athletes/
│   │           ├── dojos/
│   │           ├── achievements/
│   │           ├── events/
│   │           ├── gallery/
│   │           ├── members/
│   │           └── sponsors/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layouts/           # PublicLayout, future AdminLayout shell
│   │   │   ├── providers/         # ThemeProvider, Router/App providers
│   │   │   └── router/            # Route definitions & lazy route boundaries
│   │   ├── modules/
│   │   │   ├── visitor/           # Public Visitor role boundary (M1)
│   │   │   │   ├── pages/         # Page compositions (Home, About, Dojos, etc.)
│   │   │   │   ├── components/    # Visitor-specific reusable widgets/cards/modals
│   │   │   │   ├── sections/      # Page-specific sections (Hero, WhoAreWe, etc.)
│   │   │   │   ├── hooks/         # Visitor data/filter hooks
│   │   │   │   ├── services/      # Data-access adapters (M1 static -> M2 REST API)
│   │   │   │   └── types/         # Visitor domain types
│   │   │   └── association-admin/ # Association Admin role boundary (M3–M4)
│   │   │       ├── pages/
│   │   │       ├── components/
│   │   │       ├── sections/
│   │   │       ├── hooks/
│   │   │       ├── services/
│   │   │       └── types/
│   │   ├── shared/                # Cross-module reusable code (never duplicated)
│   │   │   ├── components/        # Navbar, Footer, Breadcrumbs, Button, Modal, States
│   │   │   ├── constants/         # Route constants, site defaults
│   │   │   ├── hooks/             # useTheme, useDocumentTitle, etc.
│   │   │   ├── permissions/       # Exact 66 permission IDs + permission helper
│   │   │   ├── types/             # Shared DTOs & Role/Permission types
│   │   │   └── utils/             # Formatting, YouTube URL parser, safe helpers
│   │   ├── themes/                # Dedicated theme tokens & CSS variables
│   │   │   ├── tokens/            # Palette, typography, spacing, motion tokens
│   │   │   ├── light/             # Light theme CSS variable definitions
│   │   │   ├── dark/              # Dark theme CSS variable definitions
│   │   │   └── index.ts
│   │   ├── styles/                # Global Tailwind entry & base animations
│   │   └── main.tsx               # Frontend application bootstrap
│   ├── index.html                 # Includes early theme script & Google Fonts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── server/                        # Node + Express + TypeScript + Mongoose backend
│   ├── src/
│   │   ├── config/                # Validated env config & DB connection adapter
│   │   ├── database/
│   │   │   ├── connection/        # Mongoose connection lifecycle
│   │   │   ├── models/            # Mongoose schemas (M2+)
│   │   │   └── repositories/      # Data-access layer (queries isolated here)
│   │   ├── modules/               # Domain modules (auth, association, dojos, etc.)
│   │   │   └── health/            # Health check module (M0 verified baseline)
│   │   ├── shared/
│   │   │   ├── errors/            # AppError & centralized Express error handler
│   │   │   ├── middleware/        # Validation, auth, permission guard middleware
│   │   │   ├── permissions/       # Backend canonical 66 permission constants
│   │   │   └── utils/             # Shared backend utilities
│   │   ├── app.ts                 # Express app factory (testable without listening)
│   │   └── index.ts               # Server startup & DB bootstrap
│   ├── tsconfig.json
│   └── package.json
│
├── docs/
│   ├── architecture/              # Tech stack, folder structure, system architecture
│   ├── assets/                    # Media asset inventory & retrieval status
│   ├── decisions/                 # Architectural Decision Records (ADRs)
│   ├── milestones/                # Milestone plans, acceptance criteria & task files
│   └── requirements/              # Requirements summary & ambiguity report
├── scripts/
│   └── check-file-size.mjs        # CI guard enforcing <= 400 lines per source file
├── .env.example
├── .gitignore
├── .prettierrc.json
├── AGENTS.md
├── DESIGN.md
├── README.md
└── package.json                   # Root workspace & single `npm run ci` command
```

## Key Architectural Boundaries
1. **Two-Role Separation:** `client/src/modules/visitor/` and `client/src/modules/association-admin/` cleanly isolate Visitor-facing presentation from Association Admin CMS capabilities.
2. **Permission-Driven Authorization:** `shared/permissions/` holds the canonical permission identifiers on both client and server. No feature may check `user.role === 'admin'`; every protected check inspects permission sets.
3. **Data-Access Isolation:** All MongoDB/Mongoose queries live inside `server/src/database/repositories/` (M2+), keeping Express route handlers and business services decoupled from persistence details.
4. **Frontend API Readiness:** `visitor/services/` exposes typed async service functions in M1 backed by verified placeholder/initial data so M2 swaps them to `fetch('/api/...')` calls with zero UI component rewrites.
