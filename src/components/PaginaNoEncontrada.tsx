import { Link } from 'react-router-dom';
import styles from './PaginaNoEncontrada.module.css';

const PaginaNoEncontrada = () => {
  return (
    <div className={styles.notFound}>
      <div className={styles.notFoundNumber}>404</div>
      <h2>Página no encontrada</h2>
      <p>
        Esta joya no está en nuestro catálogo.<br />
        Vuelve a la tienda y encuentra algo especial.
      </p>
      <Link to="/" className="hero-cta">
        Volver al inicio
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </Link>
    </div>
  );
};

export default PaginaNoEncontrada;
