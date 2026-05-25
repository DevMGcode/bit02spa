import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tarjetas } from './Tarjetas';
import { catalogo } from '../utils/catalogo';
import type { Token } from '../types';
import styles from './PaginaPrivada.module.css';

const PaginaPrivada = () => {
  const [nombre, setNombre] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const raw   = localStorage.getItem('token');
    const token = raw ? (JSON.parse(raw) as Token) : null;
    if (token) {
      setNombre(token.name);
    } else {
      navigate('/iniciar-sesion');
    }
  }, [navigate]);

  return (
    <>
      <div className={styles.privateHeader}>
        <div>
          <div className={styles.privateGreeting}>
            ✦ Bienvenida, <span>{nombre}</span>
          </div>
          <p className={styles.privateGreetingSub}>
            Aquí tienes acceso exclusivo a todo nuestro catálogo
          </p>
        </div>
        <div className={styles.premiumBadge}>
          ◊ Cuenta premium
        </div>
      </div>
      <Tarjetas catalogo={catalogo} />
    </>
  );
};

export default PaginaPrivada;
