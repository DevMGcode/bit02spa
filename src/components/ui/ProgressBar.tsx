import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './ProgressBar.module.css';

/**
 * Barra dorada delgada que aparece arriba en cada cambio de ruta.
 * Estilo NProgress: avanza 25% → 55% → 80% → 100% con timings escalonados
 * y se desvanece tras llegar al 100%. Puramente decorativa.
 */
export const ProgressBar = () => {
  const [width,   setWidth]   = useState(0);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setVisible(true);
    setWidth(0);

    const t1 = setTimeout(() => setWidth(25),  50);
    const t2 = setTimeout(() => setWidth(55),  200);
    const t3 = setTimeout(() => setWidth(80),  450);
    const t4 = setTimeout(() => setWidth(100), 700);
    const t5 = setTimeout(() => setVisible(false), 1000);

    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, [location.pathname]);

  return (
    <div
      className={styles.progressBar}
      role="progressbar"
      aria-hidden="true"
      style={{
        opacity:    visible ? 1 : 0,
        width:      `${width}%`,
        transition: width === 100
          ? 'width .2s ease, opacity .3s .3s ease'
          : `width ${width < 55 ? '.2s' : '.4s'} ease`,
      }}
    />
  );
};
