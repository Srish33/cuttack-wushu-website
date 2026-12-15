# Acceptance Criteria — Milestone 2: Backend & Database Integration

- [x] All database queries isolated inside `server/src/database/repositories/` with proper indexes and pagination.
- [x] Public GET endpoints return real database records with caching headers; POST `/enquiries` and `/faqs/questions` validate via Zod and persist.
- [x] Medal statistics are automatically aggregated from Achievement records.
- [x] Frontend Visitor services fetch from `/api/v1/...` seamlessly; Supertest API integration tests and `npm run ci` pass.
