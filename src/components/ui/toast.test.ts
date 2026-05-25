/* ═══════════════════════════════════════════════════
   toast — tests del event bus
═══════════════════════════════════════════════════ */

import { describe, it, expect, vi } from 'vitest';
import { toast, _onToast } from './toast';

describe('toast()', () => {
  it('notifica a listeners con tipo success por defecto', () => {
    const spy = vi.fn();
    const off = _onToast(spy);

    toast('Hola mundo');

    expect(spy).toHaveBeenCalledOnce();
    const msg = spy.mock.calls[0][0];
    expect(msg.message).toBe('Hola mundo');
    expect(msg.type).toBe('success');
    expect(typeof msg.id).toBe('number');

    off();
  });

  it('soporta tipo error explícito', () => {
    const spy = vi.fn();
    const off = _onToast(spy);
    toast('algo falló', 'error');
    expect(spy.mock.calls[0][0].type).toBe('error');
    off();
  });

  it('cleanup function da de baja al listener', () => {
    const spy = vi.fn();
    const off = _onToast(spy);
    off();
    toast('no debería llegar');
    expect(spy).not.toHaveBeenCalled();
  });

  it('cada toast tiene un id único', () => {
    const ids: number[] = [];
    const off = _onToast((m) => ids.push(m.id));
    toast('a'); toast('b'); toast('c');
    expect(new Set(ids).size).toBe(3);
    off();
  });
});
