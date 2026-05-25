/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import path from 'path';

// NO usamos @vitejs/plugin-react acá porque inyecta `@react-refresh`
// que rompe en Vitest 4 (problema conocido). Esbuild interno de Vitest
// transforma JSX vía la opción `esbuild.jsx`.
export default defineConfig({
  esbuild: {
    jsx: 'automatic',
    jsxImportSource: 'react',
  },
  resolve: {
    alias: {
      '@':            path.resolve(__dirname, './src'),
      '@components':  path.resolve(__dirname, './src/components'),
      '@hooks':       path.resolve(__dirname, './src/hooks'),
      '@store':       path.resolve(__dirname, './src/store'),
      '@types':       path.resolve(__dirname, './src/types'),
      '@utils':       path.resolve(__dirname, './src/utils'),
    },
  },
  test: {
    globals:     true,
    environment: 'jsdom',
    environmentOptions: {
      jsdom: { url: 'http://localhost:5173/' },
    },
    setupFiles:  ['./src/test/setup.ts'],
    css:         true,
    include:     ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider:  'v8',
      reporter:  ['text', 'html'],
      exclude:   ['node_modules/', 'src/test/', '**/*.d.ts', 'src/main.tsx'],
    },
  },
});
