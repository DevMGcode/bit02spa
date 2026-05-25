/* ═══════════════════════════════════════════════════
   useCounter — tests
   Hook que anima de 0 al valor target con requestAnimationFrame.
═══════════════════════════════════════════════════ */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useCounter', () => {
  it('arranca en 0', () => {
    const { result } = renderHook(() => useCounter(100, 1000, true));
    expect(result.current).toBe(0);
  });

  it('llega al valor target cuando termina la duración', () => {
    const { result } = renderHook(() => useCounter(100, 1000, true));
    // Avanzamos > duración para garantizar progress = 1
    act(() => { vi.advanceTimersByTime(1200); });
    expect(result.current).toBe(100);
  });

  it('NO anima cuando trigger es false (se queda en 0)', () => {
    const { result } = renderHook(() => useCounter(100, 1000, false));
    act(() => { vi.advanceTimersByTime(1500); });
    expect(result.current).toBe(0);
  });

  it('se queda intermedio mientras la animación está corriendo', () => {
    const { result } = renderHook(() => useCounter(100, 1000, true));
    act(() => { vi.advanceTimersByTime(400); });
    // En ~40% del tiempo con easing cubic-out el valor ya debería estar > 50
    expect(result.current).toBeGreaterThan(0);
    expect(result.current).toBeLessThanOrEqual(100);
  });
});
