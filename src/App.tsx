import './App.css';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import { usePageTitle }        from './hooks/usePageTitle';
import type { LayoutProps }    from './types';
import { Navegacion }          from './components/Navegacion';
import { Footer }              from './components/Footer';
import { ErrorBoundary }       from './components/ErrorBoundary';

// UI system — siempre presentes, no se lazy-loadean
import { CustomCursor }  from './components/ui/CustomCursor';
import { ToastManager }  from './components/ui/ToastManager';
import { ProgressBar }   from './components/ui/ProgressBar';
import { BackToTop }     from './components/ui/BackToTop';

// Páginas — carga diferida por ruta (code splitting automático)
const PaginaInicio        = lazy(() => import('./components/PaginaInicio'));
const PaginaServicios     = lazy(() => import('./components/PaginaServicios'));
const PaginaProductos     = lazy(() => import('./components/PaginaProductos'));
const PaginaAcercaDe      = lazy(() => import('./components/PaginaAcercaDe'));
const PaginaContacto      = lazy(() => import('./components/PaginaContacto'));
const PaginaRegistro      = lazy(() => import('./components/PaginaRegistro'));
const PaginaIniciarSesion = lazy(() => import('./components/PaginaIniciarSesion'));
const PaginaPrivada       = lazy(() => import('./components/PaginaPrivada'));
const PaginaNoEncontrada  = lazy(() => import('./components/PaginaNoEncontrada'));

// Scroll al tope en cada cambio de ruta
const ScrollReset = (): null => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Skeleton minimalista mientras carga la página diferida
const PageFallback = () => (
  <div className="page-fallback" aria-busy="true" aria-label="Cargando página">
    <div className="page-fallback__bar skeleton-shimmer" />
  </div>
);

const HIDE_FOOTER = ['/registro', '/iniciar-sesion'];

function Layout({ logueado, setLogueado }: LayoutProps): JSX.Element {
  const location   = useLocation();
  const showFooter = !HIDE_FOOTER.includes(location.pathname);
  usePageTitle();

  return (
    <>
      <ProgressBar />
      <Navegacion logueado={logueado} setLogueado={setLogueado} />
      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary>
          <Suspense fallback={<PageFallback />}>
            {/* key={pathname} hace que React remonte el árbol y dispare la animación de entrada */}
            <div key={location.pathname} className="page-transition">
              <Routes location={location}>
                <Route path="/"               element={<PaginaInicio />} />
                <Route path="/servicios"      element={<PaginaServicios />} />
                <Route path="/productos"      element={<PaginaProductos />} />
                <Route path="/acerca-de"      element={<PaginaAcercaDe />} />
                <Route path="/contacto"       element={<PaginaContacto />} />
                <Route path="/registro"       element={<PaginaRegistro      setLogueado={setLogueado} />} />
                <Route path="/iniciar-sesion" element={<PaginaIniciarSesion setLogueado={setLogueado} />} />
                <Route path="/privado"        element={<PaginaPrivada />} />
                <Route path="*"               element={<PaginaNoEncontrada />} />
              </Routes>
            </div>
          </Suspense>
        </ErrorBoundary>
      </main>
      {showFooter && <Footer />}
      <BackToTop />
    </>
  );
}

function App() {
  const [logueado, setLogueado] = useState(false);

  useEffect(() => {
    const backend = localStorage.getItem('backend');
    const token   = localStorage.getItem('token');
    if (backend && token) setLogueado(true);
  }, []);

  return (
    <BrowserRouter basename="/bit02spa">
      <ScrollReset />
      <CustomCursor />
      <ToastManager />
      <Layout logueado={logueado} setLogueado={setLogueado} />
    </BrowserRouter>
  );
}

export default App;
