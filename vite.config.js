/**
 * Vite build and development server configuration for the QUARDS studio site.
 * Runs locally on port 5174 so it can run side-by-side with the personal
 * portfolio dev server (which defaults to port 5173).
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5174,
  },
});
