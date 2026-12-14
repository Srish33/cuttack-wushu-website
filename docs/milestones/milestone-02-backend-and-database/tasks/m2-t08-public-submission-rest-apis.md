# M2-T08: Public Submission REST APIs

- **Task ID:** M2-T08
- **Task Title:** Public Submission REST APIs
- **Related Milestone:** Milestone 2: Backend & Database Integration
- **Related Requirement IDs:** REQ-H5, REQ-I2
- **Completion Status:** Not Started

## Objective
Implement Zod-validated POST endpoints for Visitor Enquiries and moderated FAQ Questions.

## Scope
Implement and verify `Public Submission REST APIs` strictly within the approved CDWA scope and architectural boundaries defined in `AGENTS.md`.

## Components / Files Involved
- `server/src/modules/contact/, faqs/`

## Implementation Instructions
1. Review `AGENTS.md`, `DESIGN.md`, and `docs/requirements/requirements-and-ambiguities.md` for applicable constraints.
2. Implement changes cleanly in small, single-responsibility modules (strictly `<= 400` lines per source file).
3. Enforce these exact maximum field lengths in the backend Zod schemas, mirroring the frontend `FORM_FIELD_LIMITS` (`client/src/modules/visitor/utils/validateForms.ts`): name ≤ 100, email ≤ 254 (valid email format), phone ≤ 20, message ≤ 2000, question ≤ 2000 characters. The current frontend forms collect name/email/message (enquiry) and name/email/question (FAQ) only; keep the phone limit reserved in the enquiry schema for parity if a phone field is submitted.
4. Enforce permission-based checks (never hardcoded role names) and keep Instructor/Coach names hidden on public Dojo views.
5. Run `npm run ci` after completion.

## Dependencies
- M2-T07

## Acceptance Criteria
- Implementation matches the Revised Data Fields, Permissions Inventory, and Stitch design specifications.
- All files stay within the 400-line limit and pass ESLint, Prettier, and strict TypeScript checks.

## Testing Requirements
- Add or update automated unit/component/integration tests covering critical paths and edge cases.
- Verify `npm run ci` passes cleanly.
