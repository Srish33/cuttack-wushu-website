import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';
import { fixtureFetch } from '../modules/visitor/services/testApiFixture';

// Visitor services fetch from /api/v1; stub fetch with fixture payloads so
// tests exercise the real service layer without a running backend.
vi.stubGlobal('fetch', fixtureFetch);

Object.defineProperty(window, 'scrollTo', { configurable: true, value: vi.fn() });
Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
  configurable: true,
  value: vi.fn(),
});
