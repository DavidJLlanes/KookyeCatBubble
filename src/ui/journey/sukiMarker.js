// El gato elegido en miniatura sentada junto al nivel actual del mapa, en el lado
// contrario al siguiente nivel para no taparlo.
import { drawCat } from '../../render/cat/drawCat.js';

// El lienzo deja margen para orejas, cola y el saltito: nada queda cortado.
const W = 92;
const H = 84;
const SIDE_OFFSET = 58;

export function createSukiMarker(node, side, palette) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.className = 'suki-marker';
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.left = `calc(${node.x * 100}% + ${side * SIDE_OFFSET}px)`;
  canvas.style.top = `${node.y}px`;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  if (side < 0) { ctx.translate(W, 0); ctx.scale(-1, 1); }
  drawCat(ctx, { x: W / 2 - 6, y: H - 6, size: 60, palette, time: 0.5 });
  return canvas;
}
