import { defineConfig } from 'vite';
// Relative paths keep the isolated build portable under a GitHub Pages subpath.
export default defineConfig({
  base: './',
  build: { target: ['es2022', 'safari16', 'chrome109'], sourcemap: false },
  server: { host: '127.0.0.1' }
});
