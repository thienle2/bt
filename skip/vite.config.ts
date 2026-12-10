import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standalone prototype app. Run with `npm run dev:skip` from the repo root.
export default defineConfig({
  root: __dirname,
  plugins: [react()],
  server: { port: 5174, strictPort: true },
  build: { outDir: 'dist', emptyOutDir: true },
});
