import { Tarjeta } from './Tarjeta';
import { Carrito } from './Carrito';
import { toast }   from './ui/toast';
import { useCartStore } from '../store/useCartStore';
import type { Articulo } from '../types';
import styles from './Tarjetas.module.css';

interface TarjetasProps { catalogo: Articulo[]; }

const formatPrice = (n: number): string =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

const DELAYS = ['0s','.07s','.14s','.21s','.28s','.35s','.42s','.49s'];

export const Tarjetas = ({ catalogo }: TarjetasProps) => {
  const productos       = useCartStore((s) => s.productos);
  const modal           = useCartStore((s) => s.modal);
  const total           = useCartStore((s) => s.total());
  const agregar         = useCartStore((s) => s.agregarAlCarrito);
  const limpiar         = useCartStore((s) => s.limpiarCarrito);
  const confirmarPago   = useCartStore((s) => s.confirmarPago);
  const cerrarModal     = useCartStore((s) => s.cerrarModal);

  const handleAdd = (item: Articulo): void => {
    agregar(item);
    toast(`${item.nombre} añadido al carrito`);
  };

  return (
    <>
      {/* ── Modal ── */}
      {modal && (
        <div className={styles.modalOverlay} onClick={cerrarModal}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            {modal === 'gracias' ? (
              <div className={styles.modalSuccess}>
                <span className={styles.modalSuccessIcon}>◊</span>
                <h3>¡Gracias por tu compra!</h3>
                <p>Tu pedido ha sido registrado. Uno de nuestros asesores se pondrá en contacto contigo para coordinar la entrega.</p>
                <button className="btn-primary" onClick={cerrarModal}>Cerrar</button>
              </div>
            ) : (
              <>
                <h3 className={styles.modalTitle}>Resumen de compra</h3>
                {productos.map((p) => (
                  <div className={styles.modalItem} key={p.id}>
                    <span>{p.nombre} × {p.cantidad}</span>
                    <span>{formatPrice(p.precio * p.cantidad)}</span>
                  </div>
                ))}
                <div className={styles.modalTotal}>
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className={styles.modalActions}>
                  <button className="btn-outline-danger" onClick={limpiar}>Cancelar</button>
                  <button onClick={cerrarModal}>Seguir comprando</button>
                  <button
                    className="btn-primary"
                    style={{ flex: 1, marginTop: 0, padding: '1.2rem' }}
                    onClick={confirmarPago}
                  >
                    Confirmar pago
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Cart ── */}
      <Carrito />

      {/* ── Grid ── */}
      <div className={styles.catalogSection}>
        <h2 className={styles.catalogTitle}>
          <span className="text-shimmer">Catálogo exclusivo</span>
        </h2>
        <div className={styles.catalogGrid}>
          {catalogo.map((articulo, i) => (
            <Tarjeta
              key={articulo.id}
              articulo={articulo}
              agregarAlCarrito={handleAdd}
              delay={DELAYS[i % DELAYS.length]}
            />
          ))}
        </div>
      </div>
    </>
  );
};
