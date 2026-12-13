# Acceptance Criteria — Milestone 2: Backend & Database Integration

- [ ] All database queries isolated inside `server/src/database/repositories/` with proper indexes and pagination.
- [ ] Public GET endpoints return real database records with caching headers; POST `/enquiries` and `/faqs/questions` validate via Zod and persist.
- [ ] Medal statistics are automatically aggregated from Achievement records.
- [ ] Frontend Visitor services fetch from `/api/v1/...` seamlessly; Supertest API integration tests and `npm run ci` pass.
