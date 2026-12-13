# Acceptance Criteria — Milestone 3: Association Admin Authentication & Permissions

- [ ] Only `visitor` and `association_admin` roles exist; zero hardcoded `user.role === 'admin'` feature checks.
- [ ] Every protected API route enforces `requireAuth` + `requirePermission(PERMISSIONS.*)` on the backend.
- [ ] Direct unauthorized/forbidden API tests verify 401/403 enforcement.
- [ ] Association Admin login flow, protected route guard, and `npm run ci` pass.
