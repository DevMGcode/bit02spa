/* ═══════════════════════════════════════════════════
   useCartStore — tests
   Cubre acciones, derivados y persistencia.
═══════════════════════════════════════════════════ */

import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from './useCartStore';
import type { Articulo } from '../types';

const anillo: Articulo = { id: 1, nombre: 'Anillos', precio: 30000, imagen: 'anillos.jpg' };
const reloj:  Articulo = { id: 8, nombre: 'Reloj',   precio: 90000, imagen: 'reloj.jpg'   };

/** Reset al estado inicial antes de cada test */
beforeEach(() => {
  useCartStore.setState({ carrito: [], productos: [], modal: null });
});

describe('useCartStore — acciones', () => {
  it('arranca vacío', () => {
    const s = useCartStore.getState();
    expect(s.carrito).toEqual([]);
    expect(s.productos).toEqual([]);
    expect(s.modal).toBeNull();
  });

  it('agregarAlCarrito añade el item al carrito y crea producto con cantidad 1', () => {
    useCartStore.getState().agregarAlCarrito(anillo);
    const s = useCartStore.getState();
    expect(s.carrito).toEqual([anillo]);
    expect(s.productos).toEqual([{ ...anillo, cantidad: 1 }]);
  });

  it('clicks múltiples del mismo item incrementan la cantidad del producto', () => {
    const { agregarAlCarrito } = useCartStore.getState();
    agregarAlCarrito(anillo);
    agregarAlCarrito(anillo);
    agregarAlCarrito(anillo);
    const s = useCartStore.getState();
    expect(s.carrito).toHaveLength(3);
    expect(s.productos).toHaveLength(1);
    expect(s.productos[0].cantidad).toBe(3);
  });

  it('agregar items distintos crea entradas separadas de producto', () => {
    const { agregarAlCarrito } = useCartStore.getState();
    agregarAlCarrito(anillo);
    agregarAlCarrito(reloj);
    const s = useCartStore.getState();
    expect(s.productos).toHaveLength(2);
    expect(s.productos.map(p => p.id)).toEqual([1, 8]);
  });

  it('limpiarCarrito resetea TODO incluido el modal', () => {
    const { agregarAlCarrito, manejarPago, limpiarCarrito } = useCartStore.getState();
    agregarAlCarrito(anillo);
    manejarPago();
    expect(useCartStore.getState().modal).toBe('resumen');

    limpiarCarrito();
    const s = useCartStore.getState();
    expect(s.carrito).toEqual([]);
    expect(s.productos).toEqual([]);
    expect(s.modal).toBeNull();
  });

  it('manejarPago NO abre el modal si el carrito está vacío', () => {
    useCartStore.getState().manejarPago();
    expect(useCartStore.getState().modal).toBeNull();
  });

  it('manejarPago abre el modal "resumen" cuando hay productos', () => {
    const { agregarAlCarrito, manejarPago } = useCartStore.getState();
    agregarAlCarrito(anillo);
    manejarPago();
    expect(useCartStore.getState().modal).toBe('resumen');
  });

  it('confirmarPago vacía el carrito y abre el modal "gracias"', () => {
    const { agregarAlCarrito, confirmarPago } = useCartStore.getState();
    agregarAlCarrito(anillo);
    agregarAlCarrito(reloj);
    confirmarPago();
    const s = useCartStore.getState();
    expect(s.carrito).toEqual([]);
    expect(s.productos).toEqual([]);
    expect(s.modal).toBe('gracias');
  });

  it('cerrarModal vuelve modal a null sin tocar carrito', () => {
    const { agregarAlCarrito, manejarPago, cerrarModal } = useCartStore.getState();
    agregarAlCarrito(anillo);
    manejarPago();
    cerrarModal();
    const s = useCartStore.getState();
    expect(s.modal).toBeNull();
    expect(s.productos).toHaveLength(1); // carrito intacto
  });
});

describe('useCartStore — derivados', () => {
  it('total() calcula precio × cantidad sumado', () => {
    const { agregarAlCarrito, total } = useCartStore.getState();
    agregarAlCarrito(anillo);  // 30000 × 1
    agregarAlCarrito(reloj);   // 90000 × 1
    agregarAlCarrito(anillo);  // 30000 × 1 más → cantidad 2
    expect(total()).toBe(30000 * 2 + 90000);
  });

  it('cartCount() devuelve el largo del carrito (clicks totales)', () => {
    const { agregarAlCarrito, cartCount } = useCartStore.getState();
    agregarAlCarrito(anillo);
    agregarAlCarrito(anillo);
    agregarAlCarrito(reloj);
    expect(cartCount()).toBe(3);
  });

  it('productCount() devuelve la cantidad de productos únicos', () => {
    const { agregarAlCarrito, productCount } = useCartStore.getState();
    agregarAlCarrito(anillo);
    agregarAlCarrito(anillo);
    agregarAlCarrito(reloj);
    expect(productCount()).toBe(2);
  });

  it('total() de carrito vacío es 0', () => {
    expect(useCartStore.getState().total()).toBe(0);
  });
});

describe('useCartStore — persistencia', () => {
  it('escribe en localStorage bajo la clave "bendita-joya-cart"', () => {
    useCartStore.getState().agregarAlCarrito(anillo);
    const stored = localStorage.getItem('bendita-joya-cart');
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed.state.productos).toHaveLength(1);
    expect(parsed.state.productos[0].id).toBe(1);
  });

  it('NO persiste el estado del modal (campo excluido por partialize)', () => {
    const { agregarAlCarrito, manejarPago } = useCartStore.getState();
    agregarAlCarrito(anillo);
    manejarPago();
    const parsed = JSON.parse(localStorage.getItem('bendita-joya-cart')!);
    expect(parsed.state.modal).toBeUndefined();
  });
});
