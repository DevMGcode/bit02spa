import React from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Servicio } from '../types';
import styles from './PaginaServicios.module.css';

const services: Servicio[] = [
  { icon:'◈', title:'Diseño Personalizado',      desc:'Creamos la joya de tus sueños desde cero. Trabajamos contigo en cada detalle hasta lograr una pieza única e irrepetible.' },
  { icon:'❖', title:'Argollas de Matrimonio',    desc:'Argollas en oro 18k, blanco, amarillo, rosado y platino. Selección y grabado incluidos para sellar tu compromiso.' },
  { icon:'◊', title:'Anillos de Compromiso',     desc:'Colección de anillos con diamantes certificados y piedras preciosas. Asesoría experta para elegir el anillo perfecto.' },
  { icon:'❋', title:'Restauración y Reparación', desc:'Devolvemos el brillo original a tus joyas favoritas. Soldaduras, cambio de piedras, pulido y rhodiado profesional.' },
  { icon:'✎', title:'Grabado y Personalización', desc:'Graba nombres, fechas o mensajes especiales en cualquier pieza. Disponible en texto, tipografías y diseños especiales.' },
  { icon:'⏲', title:'Relojes de Marca',           desc:'Distribuidores autorizados de las marcas más reconocidas. Garantía oficial y servicio técnico especializado.' },
  { icon:'✧', title:'Limpieza Profesional',       desc:'Mantenimiento completo con ultrasonido y pulido profesional. Tus joyas lucirán como el primer día.' },
  { icon:'◇', title:'Tasación y Certificación',  desc:'Evaluación profesional del valor de tus joyas con certificado oficial. Ideal para seguros e inventarios.' },
  { icon:'❀', title:'Empaque de Regalo',          desc:'Presentación premium en estuches exclusivos con envoltura de lujo. Haz de cada entrega un momento especial.' },
];

const DELAYS = ['0s','.07s','.14s','.21s','.28s','.35s','.42s','.49s','.56s'];

interface ServiceCardProps extends Servicio { delay: string; }

const ServiceCard = ({ icon, title, desc, delay }: ServiceCardProps) => {
  const [ref, visible] = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.serviceCard, 'glow-ring', 'scroll-reveal', visible && 'scroll-reveal--scale-in')}
      style={{ transitionDelay: delay }}
    >
      <span className={styles.serviceIcon}>{icon}</span>
      <h3 className={styles.serviceTitle}>{title}</h3>
      <p className={styles.serviceDesc}>{desc}</p>
    </div>
  );
};

const PaginaServicios = () => {
  const [ctaRef, ctaVis] = useScrollReveal<HTMLDivElement>();

  return (
    <>
      {/* Banner principal */}
      <section className="page-hero">
        <div className="page-hero__glow" />
        <span className="section-eyebrow section-eyebrow--gold">Lo que hacemos</span>
        <h1 className="section-title section-title--light">
          Servicios de <em className="text-shimmer">joyería premium</em>
        </h1>
        <p className="page-hero__subtitle">
          Desde el diseño hasta la entrega, cada proceso refleja nuestra pasión por la excelencia artesanal.
        </p>
      </section>

      {/* Grilla de servicios */}
      <section className="section">
        <div className="section-inner">
          <div className={styles.servicesGrid}>
            {services.map(({ icon, title, desc }, i) => (
              <ServiceCard key={title} icon={icon} title={title} desc={desc} delay={DELAYS[i]} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaCream}>
        <div
          className={clsx('section-inner', 'scroll-reveal', ctaVis && 'scroll-reveal--in')}
          ref={ctaRef as React.RefObject<HTMLDivElement>}
        >
          <span className="section-eyebrow">¿Tienes un proyecto en mente?</span>
          <h2 className="section-title section-title--spaced">
            Hablemos de tu <em>joya ideal</em>
          </h2>
          <p className="section-desc section-desc--spaced">
            Nuestros asesores están listos para guiarte en cada paso. Agenda una consulta sin costo.
          </p>
          <Link to="/contacto" className="hero-cta hero-cta--inline">
            Agendar consulta gratuita
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
};

export default PaginaServicios;
