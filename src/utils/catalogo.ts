import type { Articulo } from '../types';
import anillos    from '../assets/images/anillos.jpg';
import aretes     from '../assets/images/aretes.jpg';
import cadena     from '../assets/images/cadena.jpg';
import collares   from '../assets/images/collares.jpg';
import gargantilla from '../assets/images/gargantilla.jpg';
import matrimonio from '../assets/images/matrimonio.jpg';
import pulsera    from '../assets/images/pulsera.jpg';
import reloj      from '../assets/images/reloj.jpg';

export const catalogo: Articulo[] = [
  {
    id: 1,
    imagen: anillos,
    nombre: 'Anillos',
    precio: 30000,
  },
  {
    id: 2,
    imagen: aretes,
    nombre: 'Aretes',
    precio: 25000,
  },
  {
    id: 3,
    imagen: cadena,
    nombre: 'Cadena',
    precio: 80000,
  },
  {
    id: 4,
    imagen: collares,
    nombre: 'Collares',
    precio: 200000,
  },
  {
    id: 5,
    imagen: gargantilla,
    nombre: 'Gargantilla',
    precio: 250000,
  },
  {
    id: 6,
    imagen: matrimonio,
    nombre: 'Matrimonio',
    precio: 300000,
  },
  {
    id: 7,
    imagen: pulsera,
    nombre: 'Pulsera',
    precio: 25000,
  },
  {
    id: 8,
    imagen: reloj,
    nombre: 'Reloj',
    precio: 90000,
  },
];
