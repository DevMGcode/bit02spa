import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import logo from '../assets/images/logo.png';
import { useCartStore } from '../store/useCartStore';
import type { LayoutProps } from '../types';
import styles from './Navegacion.module.css';

export const Navegacion = ({ logueado, setLogueado }: LayoutProps): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Carrito: se suscribe directo al store. Sin CustomEvent, sin polling de localStorage.
  const cartCount      = useCartStore((s) => s.cartCount());
  const limpiarCarrito = useCartStore((s) => s.limpiarCarrito);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const manejarCerrarSesion = (): void => {
    localStorage.removeItem('token');
    limpiarCarrito();
    setLogueado(false);
    navigate('/iniciar-sesion');
  };

  const isActive = (path: string): string =>
    location.pathname === path ? styles.active : '';

  const navLinks = [
    { to: '/',          label: 'Inicio' },
    { to: '/servicios', label: 'Servicios' },
    { to: '/productos', label: 'Colecciones' },
    { to: '/acerca-de', label: 'Nosotros' },
    { to: '/contacto',  label: 'Contacto' },
  ];

  return (
    <header
      className={clsx(styles.navWrapper, scrolled && styles.navWrapperScrolled)}
      role="banner"
    >
      <Link to="/" className={styles.navLogo} aria-label="Bendita Joya — Inicio">
        <img src={logo} alt="Bendita Joya" />
      </Link>

      <nav role="navigation" aria-label="Menú principal">
        <ul className={clsx(styles.navLinks, menuOpen && styles.open)} role="list">
          {navLinks.map(({ to, label }) => (
            <li key={to} role="listitem">
              <Link to={to} className={isActive(to)}>{label}</Link>
            </li>
          ))}
          {logueado && (
            <li role="listitem">
              <Link to="/privado" className={isActive('/privado')}>
                Mi cuenta
                {cartCount > 0 && (
                  <span
                    className={styles.navCartBadge}
                    aria-label={`${cartCount} artículos en carrito`}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          )}
        </ul>
      </nav>

      <div className={clsx(styles.navAuth, menuOpen && styles.open)}>
        {logueado ? (
          <button className={styles.btnNavSolid} onClick={manejarCerrarSesion}>
            Cerrar sesión
          </button>
        ) : (
          <>
            <Link to="/iniciar-sesion">
              <button className={styles.btnNavGhost}>Iniciar sesión</button>
            </Link>
            <Link to="/registro">
              <button className={styles.btnNavSolid}>Registrarse</button>
            </Link>
          </>
        )}
      </div>

      <button
        className={clsx(styles.navHamburger, menuOpen && styles.open)}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        aria-controls="nav-mobile-menu"
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
};
