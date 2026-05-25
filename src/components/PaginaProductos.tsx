import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { catalogo } from '../utils/catalogo';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Articulo } from '../types';
import styles from './PaginaProductos.module.css';

const CATS = ['Todos','Anillos','Aretes','Cadena','Collares','Gargantilla','Matrimonio','Pulsera','Reloj'];

const formatPrice = (n: number): string =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

interface CollectionCardProps { item: Articulo; delay: string; }

const CollectionCard = ({ item, delay }: CollectionCardProps) => {
  const [ref, vis] = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.collectionCard, 'scroll-reveal', vis && 'scroll-reveal--in')}
      style={{ transitionDelay: delay }}
    >
      <img src={item.imagen} alt={item.nombre} loading="lazy" />
      <div className={styles.collectionCardOverlay}>
        <div className={styles.collectionCardName}>{item.nombre}</div>
        <div className={styles.collectionCardPrice}>{formatPrice(item.precio)}</div>
        <Link to="/registro" className={styles.collectionCardBtn}>
          Adquirir
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>
    </div>
  );
};

const PaginaProductos = () => {
  const [filtro, setFiltro] = useState('Todos');
  const [heroRef, heroVis]  = useScrollReveal<HTMLDivElement>(0.1);
  const [ctaRef,  ctaVis]   = useScrollReveal<HTMLDivElement>();

  const visibles = filtro === 'Todos' ? catalogo : catalogo.filter((p) => p.nombre === filtro);

  return (
    <>
      {/* Banner principal */}
      <section className="page-hero">
        <div className="page-hero__glow" />
        <div
          ref={heroRef as React.RefObject<HTMLDivElement>}
          className={clsx('page-hero__content', 'scroll-reveal', heroVis && 'scroll-reveal--in')}
        >
          <span className="section-eyebrow section-eyebrow--gold">Nuestra tienda</span>
          <h1 className="section-title section-title--light">
            Colecciones <em className="text-shimmer">exclusivas</em>
          </h1>
          <p className="page-hero__subtitle">
            Cada pieza es creada con materiales de la más alta calidad y el sello artesanal que nos caracteriza.
          </p>
        </div>
      </section>

      {/* Pills de filtros por categoría */}
      <section className="section section--pb-sm">
        <div className="section-inner">
          <div className={styles.filterPills}>
            {CATS.map((cat, i) => (
              <button
                key={cat}
                className={clsx(styles.filterPill, filtro === cat && styles.filterPillActive)}
                style={{ animationDelay: `${i * 0.05}s` }}
                onClick={() => setFiltro(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grilla de productos */}
      <section className="section section--pt-sm section--pb-xl">
        <div className="section-inner">
          <div className={styles.collectionsGrid}>
            {visibles.map((item, i) => (
              <CollectionCard key={item.id} item={item} delay={`${(i % 4) * 0.1}s`} />
            ))}
          </div>

          {!visibles.length && (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcon}>◊</div>
              <p className={styles.emptyStateText}>No encontramos productos en esta categoría.</p>
            </div>
          )}

          {/* Login CTA */}
          <div
            ref={ctaRef as React.RefObject<HTMLDivElement>}
            className={clsx(styles.productsCta, 'scroll-reveal', ctaVis && 'scroll-reveal--in')}
          >
            <div className={styles.productsCtaEmoji}>❖</div>
            <h3 className={styles.productsCtaTitle}>¿Listo para comprar?</h3>
            <p className={styles.productsCtaText}>
              Crea tu cuenta para acceder a nuestro catálogo completo con precios especiales y beneficios exclusivos.
            </p>
            <div className={styles.productsCtaActions}>
              <Link to="/registro" className="hero-cta">Crear cuenta gratis</Link>
              <Link to="/iniciar-sesion" className="btn-ghost-white">Ya tengo cuenta</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PaginaProductos;
