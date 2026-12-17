import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * In dev, give the page a title. Production builds get full per-route metadata
 * (title, description, canonical, Open Graph, JSON-LD) from scripts/prerender.mjs.
 */
const devHead = (): Plugin => ({
  name: 'yrb-dev-head',
  apply: 'serve',
  transformIndexHtml: (html) =>
    html.replace('<!--head-->', '<title>YourRankBuddy (dev)</title><meta name="description" content="" />'),
});

export default defineConfig({
  plugins: [react(), devHead()],
  build: {
    target: 'es2022',
  },
});
