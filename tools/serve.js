// Servidor estático mínimo para desarrollo (sin dependencias).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const PORT = Number(process.env.PORT) || 8000;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.md': 'text/plain; charset=utf-8',
};

async function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0]));
  const full = join(ROOT, clean);
  if (!full.startsWith(ROOT)) return null;
  const info = await stat(full).catch(() => null);
  if (!info) return null;
  return info.isDirectory() ? join(full, 'index.html') : full;
}

createServer(async (req, res) => {
  const file = await resolveFile(req.url || '/');
  const body = file && (await readFile(file).catch(() => null));
  if (!body) {
    res.writeHead(404).end('No encontrado');
    return;
  }
  res.writeHead(200, {
    'Content-Type': TYPES[extname(file)] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}).listen(PORT, () => console.log(`Suki Bubbles en http://localhost:${PORT}`));
