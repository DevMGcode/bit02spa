/* ═══════════════════════════════════════════════════
   Carrito — tests de integración con el store.
   Verifica que el componente lee/escribe el store correctamente.
═══════════════════════════════════════════════════ */

import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Carrito } from './Carrito';
import { useCartStore } from '../store/useCartStore';
import type { Articulo } from '../types';

const anillo: Articulo = { id: 1, nombre: 'Anillos', precio: 30000, imagen: 'anillos.jpg' };
const reloj:  Articulo = { id: 8, nombre: 'Reloj',   precio: 90000, imagen: 'reloj.jpg'   };

beforeEach(() => {
  useCartStore.setState({ carrito: [], productos: [], modal: null });
});

describe('<Carrito />', () => {
  it('renderiza ceros cuando el carrito está vacío', () => {
    render(<Carrito />);
    // Cuenta de artículos y productos
    expect(screen.getAllByText('0')).toHaveLength(2);
    // Total formateado en COP
    expect(screen.getByText(/\$\s?0/)).toBeInTheDocument();
  });

  it('NO muestra los botones Limpiar/Pagar cuando el total es 0', () => {
    render(<Carrito />);
    expect(screen.queryByText(/Limpiar/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Pagar/i)).not.toBeInTheDocument();
  });

  it('refleja artículos y total cuando se agrega al store', () => {
    useCartStore.getState().agregarAlCarrito(anillo);
    useCartStore.getState().agregarAlCarrito(reloj);
    render(<Carrito />);
    // 2 clicks totales, 2 productos únicos
    expect(screen.getAllByText('2')).toHaveLength(2);
    // Total = 30000 + 90000 = 120000 (formato COP: $ 120.000)
    expect(screen.getByText(/120\.000/)).toBeInTheDocument();
  });

  it('botón Limpiar resetea el carrito en el store', async () => {
    const user = userEvent.setup();
    useCartStore.getState().agregarAlCarrito(anillo);
    render(<Carrito />);

    const limpiar = screen.getByRole('button', { name: /Limpiar/i });
    await user.click(limpiar);

    const s = useCartStore.getState();
    expect(s.carrito).toEqual([]);
    expect(s.productos).toEqual([]);
  });

  it('botón Pagar abre el modal "resumen" en el store', async () => {
    const user = userEvent.setup();
    useCartStore.getState().agregarAlCarrito(anillo);
    render(<Carrito />);

    const pagar = screen.getByRole('button', { name: /Pagar/i });
    await user.click(pagar);

    expect(useCartStore.getState().modal).toBe('resumen');
  });
});
