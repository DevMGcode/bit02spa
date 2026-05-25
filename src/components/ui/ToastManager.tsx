import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { _onToast } from './toast';
import type { ToastMessage } from '../../types';
import styles from './ToastManager.module.css';

/**
 * Renderiza la pila de notificaciones (toasts) fija abajo-derecha.
 * Se suscribe al event bus `toast()` definido en `./toast.ts` y cada mensaje
 * vive 3.2s antes de desaparecer.
 *
 * Soporta dos tipos: 'success' (borde dorado) y 'error' (borde rojo).
 */
export const ToastManager = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const off = _onToast((t) => {
      setToasts((prev) => [...prev, t]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id));
      }, 3200);
    });
    return off;
  }, []);

  if (!toasts.length) return null;

  return (
    <div className={styles.toastContainer} role="region" aria-live="polite" aria-label="Notificaciones">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={clsx(styles.toast, t.type === 'error' && styles.toastError)}
          role="alert"
        >
          <span className={styles.toastIcon}>{t.type === 'error' ? '⚠' : '✦'}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
};
