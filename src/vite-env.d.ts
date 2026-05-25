/// <reference types="vite/client" />

/* ─── Assets — TypeScript no sabe sobre estos formatos por defecto ── */
declare module '*.png'  { const src: string; export default src; }
declare module '*.jpg'  { const src: string; export default src; }
declare module '*.JPG'  { const src: string; export default src; }
declare module '*.jpeg' { const src: string; export default src; }
declare module '*.svg'  { const src: string; export default src; }
declare module '*.gif'  { const src: string; export default src; }
declare module '*.webp' { const src: string; export default src; }

/* ─── CSS plano (no módulos) — imports de efecto lateral ─────────── */
declare module '*.css';
