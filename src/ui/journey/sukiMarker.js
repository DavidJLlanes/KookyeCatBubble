// Suki en miniatura sentada junto al nivel actual del mapa, en el lado
// contrario al siguiente nivel para no taparlo.
import { CATS, DEFAULT_CAT } from '../../config/cats.js';
import { drawCat } from '../../render/cat/drawCat.js';

const SIZE = 64;
const SIDE_OFFSET = 58;

export function createSukiMarker(node, side = 1) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.className = 'suki-marker';
  canvas.width = SIZE * dpr;
  canvas.height = SIZE * dpr;
  canvas.style.left = `calc(${node.x * 100}% + ${side * SIDE_OFFSET}px)`;
  canvas.style.top = `${node.y}px`;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  if (side < 0) { ctx.translate(SIZE, 0); ctx.scale(-1, 1); }
  drawCat(ctx, { x: SIZE / 2 - 4, y: SIZE - 2, size: 56, palette: CATS[DEFAULT_CAT], time: 0.5 });
  return canvas;
}
