/**
 * Regenerates favicon PNGs, favicon.ico, logo wordmarks and the Open Graph image
 * by screenshotting small HTML templates with headless Chrome/Edge.
 * Run manually after changing the logo: `npm run assets`. Set CHROME_PATH if needed.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = resolve(root, 'public');
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error('No Chrome/Edge found. Set CHROME_PATH.');

const font = (pkg, file) => pathToFileURL(resolve(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href;
const fontCss = `
@font-face{font-family:Sora;src:url(${font('sora', 'sora-latin-wght-normal.woff2')}) format('woff2');font-weight:100 800}
@font-face{font-family:Manrope;src:url(${font('manrope', 'manrope-latin-wght-normal.woff2')}) format('woff2');font-weight:200 800}
*{margin:0;box-sizing:border-box}html,body{overflow:hidden}`;
const mark = (tile, ink) =>
  `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="13" fill="${tile}"/><path d="M14 13.6 23.7 25.6V36.4" fill="none" stroke="${ink}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.7 25.6 33.46 13.88" fill="none" stroke="#D6A943" stroke-width="4.6" stroke-linecap="round"/><path d="M38.2 8.2 30.16 11.13 36.76 16.63Z" fill="#D6A943" stroke="#D6A943" stroke-width="0.8" stroke-linejoin="round"/></svg>`;

const tmp = resolve(tmpdir(), 'yrb-assets');
mkdirSync(tmp, { recursive: true });

function shot(name, w, h, body, out) {
  const file = resolve(tmp, `${name}.html`);
  writeFileSync(file, `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}</style></head><body style="width:${w}px;height:${h}px">${body}</body></html>`);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', '--allow-file-access-from-files', '--virtual-time-budget=3000',
    `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(file).href,
  ], { stdio: 'ignore' });
  console.log('  wrote', out.replace(root, '.'));
}

// Icons
for (const [size, out] of [[32, 'favicon/icon-32.png'], [180, 'favicon/apple-touch-icon.png'], [192, 'favicon/icon-192.png'], [512, 'favicon/icon-512.png']]) {
  const pad = out.includes('apple') ? 0 : 0;
  shot(`icon-${size}`, size, size, `<div style="width:${size}px;height:${size}px;padding:${pad}px">${mark('#252525', '#F6F1E7')}</div>`, resolve(pub, out));
}

// favicon.ico (PNG payload inside an ICO container)
const png = readFileSync(resolve(pub, 'favicon/icon-32.png'));
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
writeFileSync(resolve(pub, 'favicon.ico'), Buffer.concat([header, png]));
console.log('  wrote ./public/favicon.ico');

// Wordmarks (for social profiles, proposals, etc.)
const word = (tile, ink, text, bg) => `<div style="display:flex;align-items:center;gap:22px;height:160px;padding:0 40px;background:${bg};font-family:Sora;font-size:72px;letter-spacing:-0.045em;color:${text}"><div style="width:100px;height:100px">${mark(tile, ink)}</div><span style="font-weight:400">your<b style="font-weight:700">rank</b>buddy</span></div>`;
shot('wordmark-dark', 760, 160, word('#252525', '#F6F1E7', '#252525', '#F6F1E7'), resolve(pub, 'icons/wordmark-on-ivory.png'));
shot('wordmark-light', 760, 160, word('#F6F1E7', '#252525', '#F6F1E7', '#252525'), resolve(pub, 'icons/wordmark-on-charcoal.png'));

// Open Graph image
const og = `
<div style="position:relative;width:1200px;height:630px;background:#252525;color:#F6F1E7;font-family:Manrope;overflow:hidden">
  <div style="position:absolute;inset:0;background-image:linear-gradient(to right,rgba(246,241,231,.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(246,241,231,.06) 1px,transparent 1px);background-size:60px 60px"></div>
  <div style="position:absolute;width:700px;height:700px;right:-220px;top:-260px;border-radius:50%;background:radial-gradient(circle,rgba(214,169,67,.35),transparent 65%)"></div>
  <div style="position:absolute;left:80px;top:72px;display:flex;align-items:center;gap:18px;font-family:Sora;font-size:40px;letter-spacing:-0.045em">
    <div style="width:64px;height:64px">${mark('#F6F1E7', '#252525')}</div><span>your<b>rank</b>buddy</span>
  </div>
  <div style="position:absolute;left:80px;top:215px;font-family:Sora;font-weight:600;font-size:76px;line-height:1.04;letter-spacing:-0.05em;width:1060px">
    SEO content that ranks on Google <span style="color:#D6A943;font-weight:300;font-style:italic">and gets cited by AI.</span>
  </div>
  <div style="position:absolute;left:80px;bottom:68px;display:flex;gap:14px;font-weight:700;font-size:24px">
    <span style="background:#D6A943;color:#252525;padding:10px 20px;border-radius:999px">Abdul Wahab</span>
    <span style="border:1.5px solid #3d3b38;padding:10px 20px;border-radius:999px;color:#D5D0C5">Top Rated Plus · 4.9/5 · 52 reviews</span>
  </div>
</div>`;
shot('og', 1200, 630, og, resolve(pub, 'og-image.png'));
