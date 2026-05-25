/* ═══════════════════════════════════════════════════
   Event bus minimalista para notificaciones (toasts).

   Uso desde cualquier componente:
     import { toast } from './ui/toast';
     toast('Operación exitosa');
     toast('Algo falló', 'error');

   El `ToastManager` se suscribe vía `_onToast` y renderiza los mensajes.
═══════════════════════════════════════════════════ */

import type { ToastMessage, ToastType } from '../../types';

type ToastListener = (t: ToastMessage) => void;

/* Set de funciones suscritas — permite múltiples listeners simultáneos */
const listeners = new Set<ToastListener>();

/** API pública: dispara un toast nuevo. */
export const toast = (message: string, type: ToastType = 'success'): void => {
  const id = Date.now() + Math.random();
  listeners.forEach((fn) => fn({ id, message, type }));
};

/** API interna (solo usada por ToastManager): suscribe un listener
 *  y devuelve función para desuscribirlo. */
export const _onToast = (fn: ToastListener): (() => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
