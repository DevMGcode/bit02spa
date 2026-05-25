import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/':               'Inicio — Bendita Joya',
  '/servicios':      'Servicios de joyería premium — Bendita Joya',
  '/productos':      'Colecciones exclusivas — Bendita Joya',
  '/acerca-de':      'Nuestra historia — Bendita Joya',
  '/contacto':       'Contáctanos — Bendita Joya',
  '/registro':       'Crear cuenta — Bendita Joya',
  '/iniciar-sesion': 'Iniciar sesión — Bendita Joya',
  '/privado':        'Mi cuenta — Bendita Joya',
};

export const usePageTitle = (): void => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Bendita Joya — Joyería artesanal desde 1980';
  }, [pathname]);
};
