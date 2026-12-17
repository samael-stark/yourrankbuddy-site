/**
 * Prerenders every route to static HTML (good for SEO and LCP), then writes
 * sitemap.xml, robots.txt and 404.html. Runs after `vite build` + the SSR build.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrEntry = resolve(root, 'dist-ssr', 'entry-server.js');

const { render, metaFor, headTags, allRoutes, notFoundMeta, SITE_URL } = await import(pathToFileURL(ssrEntry).href);
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');

const page = (url, meta) =>
  template.replace('<!--head-->', headTags(meta)).replace('<!--app-->', render(url));

for (const url of allRoutes) {
  const html = page(url, metaFor(url));
  const file = url === '/' ? resolve(dist, 'index.html') : resolve(dist, `.${url}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`  prerendered ${url}`);
}

writeFileSync(resolve(dist, '404.html'), page('/404-not-found', notFoundMeta));
console.log('  prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u === '/' ? '/' : u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);
writeFileSync(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('  wrote sitemap.xml + robots.txt');

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
