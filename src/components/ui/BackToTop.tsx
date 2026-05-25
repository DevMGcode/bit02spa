import { useEffect, useState } from 'react';
import clsx from 'clsx';
import styles from './BackToTop.module.css';

/**
 * Botón circular fijo abajo-izquierda que aparece tras scrollear 500px
 * y al hacer click vuelve al tope de la página con animación suave.
 */
export const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      className={clsx(styles.backToTop, show && styles.backToTopVisible)}
      onClick={scrollUp}
      aria-label="Volver arriba"
      title="Volver arriba"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    </button>
  );
};
