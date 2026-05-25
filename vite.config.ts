import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  base: '/bit02spa',
  plugins: [react()],
  assetsInclude: ['**/*.JPG', '**/*.jpg', '**/*.png', '**/*.PNG'],
  css: {
    modules: {
      // .nav-wrapper → styles.navWrapper  (hyphen → camelCase, only camelCase exported)
      localsConvention: 'camelCaseOnly',
    },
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
});
