import { useCartStore } from '../store/useCartStore';
import styles from './Carrito.module.css';

const formatPrice = (n: number): string =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(n);

export const Carrito = () => {
  const cartCount    = useCartStore((s) => s.cartCount());
  const productCount = useCartStore((s) => s.productCount());
  const total        = useCartStore((s) => s.total());
  const limpiar      = useCartStore((s) => s.limpiarCarrito);
  const manejarPago  = useCartStore((s) => s.manejarPago);

  return (
    <div className={styles.cartBar}>
      <div className={styles.cartBadge}>
        <span>{cartCount}</span>
        artículos
      </div>
      <div className={styles.cartBadge}>
        <span>{productCount}</span>
        productos
      </div>
      <div className={styles.cartTotal}>{formatPrice(total)}</div>
      <div className={styles.cartSpacer} />
      {total > 0 && (
        <>
          <button className="btn-outline-danger" onClick={limpiar}>
            ⊗ Limpiar
          </button>
          <button
            className="btn-primary"
            style={{ width: 'auto', padding: '1rem 2.8rem', marginTop: 0 }}
            onClick={manejarPago}
          >
            Pagar ✦
          </button>
        </>
      )}
    </div>
  );
};
