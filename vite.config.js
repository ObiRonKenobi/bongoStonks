import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: 'src',
  server: { host: '127.0.0.1', port: 1420, strictPort: true },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: ['widget', 'settings'].map(page =>
        fileURLToPath(new URL(`./src/${page}.html`, import.meta.url))),
    },
  },
});
