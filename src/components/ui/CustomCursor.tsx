import { useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

/**
 * Cursor de lujo:
 *   - Dot dorado que sigue la posición exacta del mouse.
 *   - Ring dorado que lo sigue con un pequeño delay (efecto magnético).
 *   - Sobre elementos interactivos (botones, links, .tilt-card) el ring se
 *     agranda y cambia opacidad — feedback hover premium.
 *   - En reduced-motion solo queda el dot, sin animaciones.
 */
export const CustomCursor = () => {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos     = useRef({ x: 0, y: 0, rx: 0, ry: 0 });
  const rafRef  = useRef<number>(0);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e: MouseEvent): void => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      dot.style.transform     = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      dot.style.opacity       = '1';
      ring.style.opacity      = '1';
    };

    /* El ring sigue al dot con interpolación lineal — efecto "atrás del dot". */
    const animate = (): void => {
      const p = pos.current;
      p.rx += (p.x - p.rx) * 0.18;
      p.ry += (p.y - p.ry) * 0.18;
      ring.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0) translate(-50%, -50%)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    const hide = (): void => {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    };

    /* Hover sobre interactivos → ring crece */
    const onOver = (e: MouseEvent): void => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [role="button"], .tilt-card, [class*="tilt"]')) {
        ring.classList.add(styles.cursorRingActive);
      } else {
        ring.classList.remove(styles.cursorRingActive);
      }
    };

    document.addEventListener('mousemove',  onMove,  { passive: true });
    document.addEventListener('mouseover',  onOver,  { passive: true });
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove',  onMove);
      document.removeEventListener('mouseover',  onOver);
      document.removeEventListener('mouseleave', hide);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={styles.cursorRing} aria-hidden="true" style={{ opacity: 0 }} />
      <div ref={dotRef}  className={styles.cursorDot}  aria-hidden="true" style={{ opacity: 0 }} />
    </>
  );
};
