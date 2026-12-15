import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps every asset path relative, so the built site works from any
// folder or static host (and opened from a USB stick via `npm run preview`).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
});
