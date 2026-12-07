import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function normalizeBasePath(value?: string): string {
  if (!value) return '/vss-alutech-solutions/';
  const withLeading = value.startsWith('/') ? value : `/${value}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  // In dev server (command === 'serve'), always serve at root '/' so localhost:3000 returns 200 OK
  // In production build (command === 'build'), use VITE_BASE_PATH or default to '/vss-alutech-solutions/' for GitHub Pages
  base: command === 'serve' ? '/' : normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@supabase')) {
            return 'vendor-supabase';
          }
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/')) {
            return 'vendor-misc';
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
}));
