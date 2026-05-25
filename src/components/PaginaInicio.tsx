import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import banner1 from '../assets/images/banner1.png';
import banner2 from '../assets/images/banner2.png';
import banner3 from '../assets/images/banner3.png';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCounter }      from '../hooks/useCounter';
import { SplitText }       from './ui/SplitText';
import type { HeroSlide }  from '../types';
import styles from './PaginaInicio.module.css';

/* Estilos inline de cada brillo — son únicos por partícula (posición,
   duración, trayectoria de translate). Por eso son válidos como inline:
   no se pueden expresar en CSS estático. */
interface SparkStyle extends React.CSSProperties {
  left: string; top: string;
  '--dur': string; '--del': string;     // duración + delay de la animación
  '--sx': string;  '--sy': string;      // trayectoria fase 1 (25%)
  '--sx2': string; '--sy2': string;     // trayectoria fase 2 (75%)
  '--sx3': string; '--sy3': string;     // trayectoria fase 3 (100%)
}
interface SparkConfig extends SparkStyle { cls?: string; }

const SPARKS: SparkConfig[] = [
  { left:'12%', top:'28%', '--dur':'5s',   '--del':'0s',   '--sx':'18px',  '--sy':'-28px', '--sx2':'35px',  '--sy2':'-55px', '--sx3':'50px',  '--sy3':'-80px' },
  { left:'80%', top:'40%', '--dur':'6s',   '--del':'.8s',  '--sx':'-20px', '--sy':'-32px', '--sx2':'-40px', '--sy2':'-60px', '--sx3':'-55px', '--sy3':'-85px' },
  { left:'25%', top:'70%', '--dur':'4.5s', '--del':'1.5s', '--sx':'22px',  '--sy':'-20px', '--sx2':'44px',  '--sy2':'-45px', '--sx3':'60px',  '--sy3':'-70px' },
  { left:'65%', top:'20%', '--dur':'7s',   '--del':'.3s',  '--sx':'-15px', '--sy':'-35px', '--sx2':'-30px', '--sy2':'-65px', '--sx3':'-45px', '--sy3':'-90px', cls:'sparkle-diamond' },
  { left:'45%', top:'58%', '--dur':'5.5s', '--del':'2s',   '--sx':'25px',  '--sy':'-15px', '--sx2':'50px',  '--sy2':'-35px', '--sx3':'70px',  '--sy3':'-55px' },
  { left:'90%', top:'62%', '--dur':'6s',   '--del':'1s',   '--sx':'-18px', '--sy':'-28px', '--sx2':'-36px', '--sy2':'-52px', '--sx3':'-50px', '--sy3':'-78px', cls:'sparkle-diamond' },
  { left:'8%',  top:'50%', '--dur':'8s',   '--del':'2.5s', '--sx':'14px',  '--sy':'-38px', '--sx2':'28px',  '--sy2':'-72px', '--sx3':'40px',  '--sy3':'-95px' },
  { left:'55%', top:'82%', '--dur':'5s',   '--del':'.6s',  '--sx':'-24px', '--sy':'-22px', '--sx2':'-48px', '--sy2':'-46px', '--sx3':'-65px', '--sy3':'-68px', cls:'sparkle-diamond' },
];

const slides: HeroSlide[] = [
  { img: banner2, badge: 'Colección 2025',         title: <>Joyas que<br/><em>cuentan tu historia</em></>,  sub: 'Diseños únicos a la medida de los momentos más importantes de tu vida.',       cta: 'Explorar colección', href: '/productos' },
  { img: banner1, badge: 'Argollas de matrimonio', title: <>El símbolo de<br/><em>tu amor eterno</em></>,   sub: 'Fundidos en oro, plata y platino. Para que cada instante dure para siempre.',  cta: 'Ver argollas',       href: '/productos' },
  { img: banner3, badge: 'Joyería personalizada',  title: <>Diseña la joya<br/><em>de tus sueños</em></>,   sub: 'Nuestros artesanos especializados crean piezas exclusivas desde 1980.',        cta: 'Contáctanos',        href: '/contacto'  },
];

interface AnimatedStatProps { raw: number; label: string; suffix: string; delay: string; }

const AnimatedStat = ({ raw, label, suffix, delay }: AnimatedStatProps) => {
  const [ref, visible] = useScrollReveal<HTMLDivElement>(0.5);
  const count = useCounter(raw, 1600, visible);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.statItem, 'scroll-reveal', visible && 'scroll-reveal--in')}
      style={{ transitionDelay: delay }}
    >
      <div className={styles.statNumber}>{suffix}{count}{raw === 12 ? 'K' : raw === 100 ? '%' : ''}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
};

interface MissionCardProps { icon: string; title: string; text: string; delay: string; }

const MissionCard = ({ icon, title, text, delay }: MissionCardProps) => {
  const [ref, visible] = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={clsx(styles.missionCard, 'tilt-card', 'img-shine', 'scroll-reveal', visible && 'scroll-reveal--in')}
      style={{ transitionDelay: delay }}
    >
      <div className={styles.missionIcon}>{icon}</div>
      <h3 className={styles.missionCardTitle}>{title}</h3>
      <p>{text}</p>
    </div>
  );
};

const PaginaInicio = () => {
  const [current, setCurrent]     = useState(0);
  const [transitioning, setTrans] = useState(false);
  const [headerRef, headerVis]    = useScrollReveal<HTMLDivElement>();
  const [ctaRef, ctaVis]          = useScrollReveal<HTMLDivElement>();

  const goTo = useCallback((idx: number): void => {
    if (transitioning) return;
    setTrans(true);
    setTimeout(() => { setCurrent(idx); setTrans(false); }, 300);
  }, [transitioning]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = (): void => goTo((current - 1 + slides.length) % slides.length);

  useEffect(() => {
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next]);

  return (
    <>
      {/* ════ BANNER PRINCIPAL CON CARRUSEL ════ */}
      <section className={styles.hero}>
        {slides.map((s, i) => (
          <div key={i} className={clsx(styles.heroSlide, i === current && styles.active)}>
            <img src={s.img} alt="" />
            <div className={styles.heroOverlay} />
          </div>
        ))}

        {/* Orbs decorativos: círculos blureados que flotan suavemente.
            Posición + tamaño + duración son únicos → inline. */}
        <div className="orb" style={{ width: '55rem', height: '55rem', background: 'var(--primary)', top: '-25%', right: '-12%', '--dur': '14s' } as React.CSSProperties} />
        <div className="orb" style={{ width: '40rem', height: '40rem', background: 'var(--gold)', bottom: '-15%', left: '-10%', '--dur': '18s' } as React.CSSProperties} />

        {/* 8 brillos dorados con trayectorias únicas (efecto luciérnaga) */}
        <div className="sparkle-wrap">
          {SPARKS.map(({ cls = '', ...style }, i) => (
            <div key={i} className={clsx('sparkle', cls)} style={style as React.CSSProperties} />
          ))}
        </div>

        {/* Texto del slide actual (badge, título, descripción, CTA) */}
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>{slides[current].badge}</span>
          <h1 className={styles.heroTitle} key={`title-${current}`}>
            <SplitText delay={0.15} stagger={0.04}>{slides[current].title}</SplitText>
          </h1>
          <p className={styles.heroSub}>{slides[current].sub}</p>
          <Link to={slides[current].href} className="hero-cta">
            {slides[current].cta}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        <button className={clsx(styles.heroArrow, styles.heroArrowPrev)} onClick={prev}>&#8249;</button>
        <button className={clsx(styles.heroArrow, styles.heroArrowNext)} onClick={next}>&#8250;</button>

        <div className={styles.heroDots}>
          {slides.map((_, i) => (
            <button
              key={i}
              className={clsx(styles.heroDot, i === current && styles.active)}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </section>

      {/* ════ BARRA DE ESTADÍSTICAS (counters animados) ════ */}
      <div className={styles.statsBar}>
        <AnimatedStat raw={45}  suffix="+" label="Años de experiencia"    delay="0s" />
        <AnimatedStat raw={12}  suffix="+" label="Mil clientes felices"    delay=".1s" />
        <AnimatedStat raw={80}  suffix="+" label="Diseños exclusivos"      delay=".2s" />
        <AnimatedStat raw={100} suffix=""  label="Materiales certificados" delay=".3s" />
      </div>

      {/* ════ MISIÓN / VISIÓN ════ */}
      <section className="section section--cream">
        <div className="section-inner">
          <div
            ref={headerRef as React.RefObject<HTMLDivElement>}
            className={clsx('section-header', 'scroll-reveal', headerVis && 'scroll-reveal--in')}
          >
            <span className="section-eyebrow">¿Quiénes somos?</span>
            <h2 className="section-title">
              Más de 4 décadas creando<br />
              <em className="text-shimmer">momentos inolvidables</em>
            </h2>
            <p className="section-desc">
              Desde 1980, Bendita Joya ha acompañado a las familias colombianas en los instantes más importantes de su vida.
            </p>
          </div>

          <div className={styles.missionGrid}>
            <MissionCard icon="◊" title="Nuestra Misión" delay="0s"
              text="En Bendita Joya convertimos los momentos más importantes de tu vida en recuerdos eternos. Diseñamos joyas a la medida: argollas de matrimonio, anillos de compromiso y las marcas más reconocidas de relojes." />
            <MissionCard icon="✦" title="Nuestra Visión" delay=".15s"
              text="Ser la marca de joyería de referencia en Colombia — presente en 15 ciudades, reconocida por acompañar a los colombianos con elegancia, calidez y excelencia artesanal en cada momento que importa." />
          </div>
        </div>
      </section>

      {/* ════ BANDA DE CIERRE CON CALL-TO-ACTION ════ */}
      <section className={styles.ctaBand}>
        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={clsx(styles.ctaBandInner, 'scroll-reveal', ctaVis && 'scroll-reveal--in')}
        >
          <div className="divider-gold divider-gold--centered">✦ &nbsp; ✦ &nbsp; ✦</div>
          <h2 className={clsx('section-title', 'section-title--light', styles.ctaBandTitle)}>
            ¿Lista para tu <em className="text-shimmer">joya perfecta?</em>
          </h2>
          <p className={styles.ctaBandDesc}>
            Diseñamos piezas únicas y personalizadas para cada momento especial.
          </p>
          <div className={styles.ctaBandActions}>
            <Link to="/productos" className="hero-cta">
              Ver colecciones
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/contacto" className="btn-ghost-white">
              Diseño personalizado
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default PaginaInicio;
