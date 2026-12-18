import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Dev-only title; real meta tags are added by scripts/prerender.mjs.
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
