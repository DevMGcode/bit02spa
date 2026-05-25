/* ═══════════════════════════════════════════════════
   Vitest global setup
   - Polyfill de localStorage/sessionStorage (jsdom 29 no los expone
     por defecto con la URL "about:blank").
   - Extiende expect con los matchers de @testing-library/jest-dom.
   - Stubs de IntersectionObserver y matchMedia (no implementados en jsdom).
   - Limpia DOM + storage entre tests.
═══════════════════════════════════════════════════ */

import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

/* ── Polyfill de Storage ──────────────────────────── */
class MemoryStorage implements Storage {
  private store: Record<string, string> = {};
  get length() { return Object.keys(this.store).length; }
  clear()                       { this.store = {}; }
  getItem(key: string)          { return this.store[key] ?? null; }
  setItem(key: string, v: string) { this.store[key] = String(v); }
  removeItem(key: string)       { delete this.store[key]; }
  key(i: number)                { return Object.keys(this.store)[i] ?? null; }
}

if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'localStorage',   { value: new MemoryStorage(), configurable: true });
  Object.defineProperty(window, 'sessionStorage', { value: new MemoryStorage(), configurable: true });
  Object.defineProperty(globalThis, 'localStorage',   { value: window.localStorage,   configurable: true });
  Object.defineProperty(globalThis, 'sessionStorage', { value: window.sessionStorage, configurable: true });
}

/* ── Stubs de APIs no soportadas por jsdom ───────── */
beforeEach(() => {
  class IO {
    observe()    {}
    unobserve()  {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] { return []; }
  }
  vi.stubGlobal('IntersectionObserver', IO);

  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media:   query,
    onchange: null,
    addEventListener:    () => {},
    removeEventListener: () => {},
    addListener:    () => {},
    removeListener: () => {},
    dispatchEvent:  () => false,
  }));
});

/* ── Limpieza entre tests ─────────────────────────── */
afterEach(() => {
  cleanup();
  if (typeof localStorage !== 'undefined') localStorage.clear();
});
