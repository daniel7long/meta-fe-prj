import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config; the `test` block configures Vitest (Jest-compatible API).
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
