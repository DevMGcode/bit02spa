/* ═══════════════════════════════════════════════════
   useCartStore — Zustand global cart state.

   Reemplaza el viejo patrón useState + localStorage + CustomEvent.
   - Estado y acciones centralizadas.
   - Persistencia automática en localStorage (middleware persist).
   - Cualquier componente se suscribe directo (Navegacion, Tarjetas, etc.)
     sin necesidad de eventos manuales.
═══════════════════════════════════════════════════ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Articulo, ArticuloEnCarrito } from '../types';

type ModalState = 'resumen' | 'gracias' | null;

interface CartState {
  /* ── datos ── */
  carrito:   Articulo[];           // historial de clicks (puede repetir)
  productos: ArticuloEnCarrito[];  // agregado por id con cantidad
  modal:     ModalState;

  /* ── derivados (selectores convenientes) ── */
  total:        () => number;
  cartCount:    () => number;
  productCount: () => number;

  /* ── acciones ── */
  agregarAlCarrito: (item: Articulo) => void;
  limpiarCarrito:   () => void;
  manejarPago:      () => void;
  confirmarPago:    () => void;
  cerrarModal:      () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      /* estado inicial */
      carrito:   [],
      productos: [],
      modal:     null,

      /* derivados */
      total:        () => get().productos.reduce((s, p) => s + p.precio * p.cantidad, 0),
      cartCount:    () => get().carrito.length,
      productCount: () => get().productos.length,

      /* acciones */
      agregarAlCarrito: (item) =>
        set((state) => {
          const idx = state.productos.findIndex((p) => p.id === item.id);
          const productos =
            idx === -1
              ? [...state.productos, { ...item, cantidad: 1 }]
              : state.productos.map((p, i) => (i === idx ? { ...p, cantidad: p.cantidad + 1 } : p));

          return { carrito: [...state.carrito, item], productos };
        }),

      limpiarCarrito: () => set({ carrito: [], productos: [], modal: null }),

      manejarPago: () => {
        if (get().productos.length) set({ modal: 'resumen' });
      },

      confirmarPago: () => set({ carrito: [], productos: [], modal: 'gracias' }),

      cerrarModal: () => set({ modal: null }),
    }),
    {
      name:    'bendita-joya-cart',                 // clave en localStorage
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({                     // qué persistir (no modal)
        carrito:   state.carrito,
        productos: state.productos,
      }),
    },
  ),
);
