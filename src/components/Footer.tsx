import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import styles from './Footer.module.css';

/**
 * Pie de página global con 3 columnas: marca, navegación y contacto.
 * Se oculta en las rutas /registro y /iniciar-sesion (configurado en App.tsx).
 */
export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        {/* Columna marca: logo + descripción corta */}
        <div className={styles.footerBrand}>
          <img src={logo} alt="Bendita Joya" />
          <p>
            Creamos joyas que cuentan historias. Desde Cali para toda Colombia,
            acompañamos tus momentos más importantes desde 1980.
          </p>
        </div>

        {/* Columna tienda: enlaces internos del sitio */}
        <div>
          <p className={styles.footerColTitle}>Tienda</p>
          <ul className={styles.footerLinks}>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/servicios">Servicios</Link></li>
            <li><Link to="/productos">Colecciones</Link></li>
            <li><Link to="/acerca-de">Nosotros</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        {/* Columna contacto: teléfono, email y horarios */}
        <div>
          <p className={styles.footerColTitle}>Contacto</p>
          <ul className={styles.footerLinks}>
            <li><a href="tel:+573214567890">+57 (1) 321 456 7890</a></li>
            <li><a href="mailto:hola@benditajoya.com.co">hola@benditajoya.com.co</a></li>
            <li><span>Cali - Colombia</span></li>
            <li><span>Lun – Sáb: 9am – 7pm</span></li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>
          © {new Date().getFullYear()}{' '}
          <span className={styles.footerGold}>Bendita Joya</span>.
          Todos los derechos reservados.
        </span>
        <span>Hecho con ♡ en Colombia</span>
      </div>
    </footer>
  );
};
