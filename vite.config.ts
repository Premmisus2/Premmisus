import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Vercel serves dist/404.html, with HTTP status 404, for any address that matches no file and no
// rewrite. It is a copy of index.html, so the app loads and shows its "page not found" screen.
// The page routes are rewritten to index.html in vercel.json (checked by scripts/check-spa-routes.mjs).
const notFoundPage = (): Plugin => ({
  name: 'premmisus-404-page',
  apply: 'build',
  closeBundle() {
    copyFileSync(resolve(__dirname, 'dist/index.html'), resolve(__dirname, 'dist/404.html'));
  },
});

export default defineConfig({
  plugins: [react(), notFoundPage()],
});
