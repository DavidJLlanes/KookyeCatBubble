// Exporta el icono de la app (src/render/appIcon.js) a todos los tamaños:
// favicon, iPhone (apple-touch-icon), Android y PWA (normal y adaptativo).
// Todos salen del mismo dibujo. Necesita Playwright con Chromium y el
// servidor de desarrollo en marcha (npm start).
// Uso: node tools/make-icons.mjs [url-base]   (por defecto http://localhost:8000)
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = process.argv[2] || 'http://localhost:8000';
const OUT = new URL('../assets/icons/', import.meta.url);
const PNGS = {
  'favicon-16.png': 16,
  'favicon-32.png': 32,
  'favicon-48.png': 48,
  'apple-touch-icon.png': 180,
  'icon-192.png': 192,
  'icon-512.png': 512,
  'icon-maskable-512.png': 512,
};

// Playwright no es dependencia del juego: se busca el del proyecto o el global.
function loadPlaywright() {
  try {
    return createRequire(import.meta.url)('playwright');
  } catch {
    return createRequire('/opt/node22/lib/node_modules/')('playwright');
  }
}

// ICO con imágenes PNG dentro (válido en todos los navegadores actuales).
function buildIco(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16;
    header.writeUInt8(size % 256, at);
    header.writeUInt8(size % 256, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((img) => img.data)]);
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${BASE}/tools/icons.html`);
await page.waitForFunction(() => window.iconReady);
await mkdir(OUT, { recursive: true });
const ico = [];
for (const [name, size] of Object.entries(PNGS)) {
  const url = await page.evaluate((s) => window.renderIcon(s), size);
  const data = Buffer.from(url.split(',')[1], 'base64');
  await writeFile(new URL(name, OUT), data);
  if (name.startsWith('favicon-')) ico.push({ size, data });
  console.log(`assets/icons/${name}`);
}
await writeFile(new URL('../favicon.ico', import.meta.url), buildIco(ico));
console.log('favicon.ico');
await browser.close();
