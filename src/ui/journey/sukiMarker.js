// Suki en miniatura sentada sobre el nivel actual del mapa.
import { CATS, DEFAULT_CAT } from '../../config/cats.js';
import { drawCat } from '../../render/cat/drawCat.js';

const SIZE = 64;

export function createSukiMarker(node) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.className = 'suki-marker';
  canvas.width = SIZE * dpr;
  canvas.height = SIZE * dpr;
  canvas.style.left = `${node.x * 100}%`;
  canvas.style.top = `${node.y}px`;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  drawCat(ctx, { x: SIZE / 2 - 4, y: SIZE - 2, size: 56, palette: CATS[DEFAULT_CAT], time: 0.5 });
  return canvas;
}
