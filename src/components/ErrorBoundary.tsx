import { Component, type ReactNode, type ErrorInfo } from 'react';
import styles from './ErrorBoundary.module.css';

interface ErrorBoundaryProps  { children: ReactNode; }
interface ErrorBoundaryState  { hasError: boolean; error: Error | null; }

/**
 * Atrapa errores de React en el árbol de componentes hijos y muestra una
 * pantalla de recuperación en lugar de romper toda la app.
 *
 * Debe ser un Class Component porque los hooks no pueden capturar errores
 * de renderizado (esa es una limitación de React).
 *
 * En desarrollo muestra el mensaje del error para debugging.
 * En producción solo muestra "Algo salió mal" + botón Volver al inicio.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  /* Cuando un hijo lanza un error, este método devuelve el nuevo state */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  /* Hook de log — en producción iría a Sentry/Datadog/etc. */
  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  /* Reset manual: limpia el state y recarga la home */
  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/bit02spa/';
  };

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className={styles.errorBoundary}>
        <div className={styles.errorBoundaryCard}>
          <span className={styles.errorBoundaryIcon}>◊</span>
          <h1 className={styles.errorBoundaryTitle}>Algo salió mal</h1>
          <p className={styles.errorBoundaryMsg}>
            Ocurrió un error inesperado. Nuestro equipo ya fue notificado.
          </p>
          {import.meta.env.DEV && (
            <pre className={styles.errorBoundaryDetail}>
              {this.state.error?.message}
            </pre>
          )}
          <button className="btn-primary" onClick={this.handleReset}>
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }
}
