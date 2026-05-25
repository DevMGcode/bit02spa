import React from 'react';
import clsx from 'clsx';
import { useScrollReveal } from '../hooks/useScrollReveal';
import tarje1 from '../assets/images/tarje1.JPG';
import tarje2 from '../assets/images/tarje2.JPG';
import tarje3 from '../assets/images/tarje3.JPG';
import type { Valor, TimelineEvento } from '../types';
import styles from './PaginaAcercaDe.module.css';

interface GalleryItemProps { img: string; caption: string; delay: string; }
interface TimelineItemProps extends TimelineEvento { delay: string; }
interface ValueCardProps extends Valor { delay: string; }

const valores: Valor[] = [
  { icon:'◊', title:'Excelencia',      desc:'Cada pieza pasa por rigurosos controles de calidad antes de llegar a tus manos.' },
  { icon:'♡', title:'Pasión',          desc:'Amamos lo que hacemos. Esa pasión se refleja en cada detalle de nuestras joyas.' },
  { icon:'⟡', title:'Confianza',       desc:'45 años construyendo relaciones sólidas con nuestros clientes y proveedores.' },
  { icon:'✦', title:'Creatividad',     desc:'Fusionamos tradición artesanal con diseño contemporáneo para crear piezas únicas.' },
  { icon:'❀', title:'Responsabilidad', desc:'Materiales de origen ético y procesos sostenibles que cuidan el planeta.' },
  { icon:'◈', title:'Innovación',      desc:'Adoptamos nuevas técnicas y tecnologías para elevar nuestros estándares cada día.' },
];

const timeline: TimelineEvento[] = [
  { year:'1980', event:'Apertura de la primera boutique Bendita Joya en el corazón de Cali.' },
  { year:'1995', event:'Expansión a 5 ciudades y lanzamiento de la línea de argollas de matrimonio.' },
  { year:'2005', event:'Incorporación de marcas internacionales de relojes a nuestro catálogo.' },
  { year:'2015', event:'Inicio del programa de joyería personalizada con diseño asistido por computadora.' },
  { year:'2025', event:'Presencia en 15 ciudades con más de 12.000 clientes satisfechos.' },
];

const gallery: GalleryItemProps[] = [
  { img: tarje1, caption: 'Atelier de diseño',      delay: '0s' },
  { img: tarje2, caption: 'Galería de colecciones', delay: '0.12s' },
  { img: tarje3, caption: 'Taller artesanal',        delay: '0.24s' },
];

const GalleryItem = ({ img, caption, delay }: GalleryItemProps) => {
  const [ref, vis] = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.aboutGalleryItem, 'scroll-reveal', vis && 'scroll-reveal--in')}
      style={{ transitionDelay: delay }}
    >
      <img src={img} alt={caption} />
      <div className={styles.aboutGalleryCaption}>{caption}</div>
    </div>
  );
};

const TimelineItem = ({ year, event, delay }: TimelineItemProps) => {
  const [ref, vis] = useScrollReveal<HTMLDivElement>(0.3);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.timelineItem, 'scroll-reveal', vis && 'scroll-reveal--left')}
      style={{ transitionDelay: delay }}
    >
      <div className={styles.timelineYear}>{year}</div>
      <div className={styles.timelineDot} />
      <div className={styles.timelineCard}>{event}</div>
    </div>
  );
};

const ValueCard = ({ icon, title, desc, delay }: ValueCardProps) => {
  const [ref, vis] = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.valueCard, 'glow-ring', 'scroll-reveal', vis && 'scroll-reveal--in')}
      style={{ transitionDelay: delay }}
    >
      <span className={styles.valueIcon}>{icon}</span>
      <h3 className={styles.valueTitle}>{title}</h3>
      <p className={styles.valueDesc}>{desc}</p>
    </div>
  );
};

const PaginaAcercaDe = () => {
  const [heroRef, heroVis] = useScrollReveal<HTMLDivElement>(0.1);
  const [galRef,  galVis]  = useScrollReveal<HTMLDivElement>();
  const [tlRef,   tlVis]   = useScrollReveal<HTMLDivElement>();
  const [valRef,  valVis]  = useScrollReveal<HTMLDivElement>();

  return (
    <>
      {/* Banner principal */}
      <section className="page-hero page-hero--tall">
        <div className="page-hero__glow" />
        <div
          ref={heroRef as React.RefObject<HTMLDivElement>}
          className={clsx('page-hero__content', 'scroll-reveal', heroVis && 'scroll-reveal--in')}
        >
          <span className="section-eyebrow section-eyebrow--gold">Nuestra historia</span>
          <h1 className="section-title section-title--light">
            45 años creando<br />
            <em className="text-shimmer">momentos eternos</em>
          </h1>
          <p className="page-hero__subtitle">
            Desde 1980, Bendita Joya ha diseñado piezas que acompañan los instantes más significativos de las familias colombianas.
          </p>
        </div>
      </section>

      {/* Galería de la boutique */}
      <section className="section">
        <div className="section-inner">
          <div
            ref={galRef as React.RefObject<HTMLDivElement>}
            className={clsx('section-header', 'scroll-reveal', galVis && 'scroll-reveal--in')}
          >
            <span className="section-eyebrow">Nuestra boutique</span>
            <h2 className="section-title">Espacios diseñados<br /><em>para ti</em></h2>
          </div>
          <div className={styles.aboutGallery}>
            {gallery.map(({ img, caption, delay }) => (
              <GalleryItem key={caption} img={img} caption={caption} delay={delay} />
            ))}
          </div>
        </div>
      </section>

      {/* Línea de tiempo */}
      <section className="section section--cream">
        <div className="section-inner">
          <div
            ref={tlRef as React.RefObject<HTMLDivElement>}
            className={clsx('section-header', 'scroll-reveal', tlVis && 'scroll-reveal--in')}
          >
            <span className="section-eyebrow">Nuestra trayectoria</span>
            <h2 className="section-title">Una historia de<br /><em>excelencia artesanal</em></h2>
          </div>
          <div className={styles.timeline}>
            <div className={styles.timelineLine} />
            <div className={styles.timelineItems}>
              {timeline.map(({ year, event }, i) => (
                <TimelineItem key={year} year={year} event={event} delay={`${i * 0.1}s`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section">
        <div className="section-inner">
          <div
            ref={valRef as React.RefObject<HTMLDivElement>}
            className={clsx('section-header', 'scroll-reveal', valVis && 'scroll-reveal--in')}
          >
            <span className="section-eyebrow">Lo que nos define</span>
            <h2 className="section-title">Nuestros <em>valores</em></h2>
            <p className="section-desc">Los principios que guían cada decisión, diseño e interacción con nuestros clientes.</p>
          </div>
          <div className={styles.valuesGrid}>
            {valores.map(({ icon, title, desc }, i) => (
              <ValueCard key={title} icon={icon} title={title} desc={desc} delay={`${i * 0.08}s`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PaginaAcercaDe;
