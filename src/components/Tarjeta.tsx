import { useRef } from 'react';
import clsx from 'clsx';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Articulo } from '../types';
import styles from './Tarjeta.module.css';

interface TarjetaProps {
  articulo: Articulo;
  agregarAlCarrito: (item: Articulo) => void;
  delay?: string;
}

const formatPrice = (n: number): string =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export const Tarjeta = ({ articulo, agregarAlCarrito, delay = '0s' }: TarjetaProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealRef, visible] = useScrollReveal<HTMLDivElement>();

  const onMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    const el  = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x    = e.clientX - rect.left;
    const y    = e.clientY - rect.top;
    const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
    const rotY = ((x - rect.width  / 2) / (rect.width  / 2)) *  7;
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    el.style.transition = 'transform .1s ease';
  };

  const onLeave = (): void => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
    el.style.transition = 'transform .45s cubic-bezier(.22,1,.36,1)';
  };

  return (
    <div
      ref={revealRef as React.RefObject<HTMLDivElement>}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'none' : 'translateY(40px)',
        transition: `opacity .7s ${delay} cubic-bezier(.22,1,.36,1), transform .7s ${delay} cubic-bezier(.22,1,.36,1)`,
      }}
    >
      <div
        ref={cardRef}
        className={clsx(styles.productCard, 'tilt-card')}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className={clsx(styles.productCardImg, 'img-shine')}>
          <img src={articulo.imagen} alt={articulo.nombre} loading="lazy" />
        </div>
        <div className={styles.productCardBody}>
          <h3 className={styles.productCardName}>{articulo.nombre}</h3>
          <div className={styles.productCardPrice}>{formatPrice(articulo.precio)}</div>
          <button className={styles.btnAddCart} onClick={() => agregarAlCarrito(articulo)}>
            + Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
};
