/* ═══════════════════════════════════════════════════
   Bendita Joya — Tipos globales del proyecto
   Todas las interfaces comparten aquí. Si un tipo
   solo lo usa UN componente, puede ir en ese archivo.
═══════════════════════════════════════════════════ */

import type { ReactNode } from 'react';

/* ─── Catálogo ──────────────────────────────────── */
export interface Articulo {
  id:      number;
  nombre:  string;
  precio:  number;
  imagen:  string;
}

/* ─── Carrito ───────────────────────────────────── */
export interface ArticuloEnCarrito extends Articulo {
  cantidad: number;
}

/* ─── Autenticación ─────────────────────────────── */
export interface UsuarioRegistrado {
  nombre:    string;
  correo:    string;
  contrasena: string;
}

export interface Token {
  name: string;
}

/* ─── Props comunes de layout ───────────────────── */
export interface AuthProps {
  setLogueado: (v: boolean) => void;
}

export interface LayoutProps extends AuthProps {
  logueado: boolean;
}

/* ─── Toast ─────────────────────────────────────── */
export type ToastType = 'success' | 'error';

export interface ToastMessage {
  id:      number;
  message: string;
  type:    ToastType;
}

/* ─── Slides del hero ───────────────────────────── */
export interface HeroSlide {
  img:   string;
  badge: string;
  title: ReactNode;
  sub:   string;
  cta:   string;
  href:  string;
}

/* ─── Servicios ─────────────────────────────────── */
export interface Servicio {
  icon:  string;
  title: string;
  desc:  string;
}

/* ─── Timeline ──────────────────────────────────── */
export interface TimelineEvento {
  year:  string;
  event: string;
}

/* ─── Valores ───────────────────────────────────── */
export interface Valor {
  icon:  string;
  title: string;
  desc:  string;
}
