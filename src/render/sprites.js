// Caché de burbujas pre-renderizadas a la resolución actual.
// Dibujar una imagen es mucho más barato que repetir degradados e iconos.
import { RADIUS } from '../config/game.js';
import { drawBubble } from './bubble.js';

const PAD = 3;
const cache = new Map();

function buildSprite(code, pixelRatio) {
  const size = (RADIUS + PAD) * 2;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(size * pixelRatio);
  canvas.height = canvas.width;
  const ctx = canvas.getContext('2d');
  ctx.scale(pixelRatio, pixelRatio);
  ctx.translate(size / 2, size / 2);
  drawBubble(ctx, RADIUS, code);
  return canvas;
}

export function drawBubbleSprite(ctx, code, x, y, pixelRatio, scale = 1) {
  const key = `${code}@${pixelRatio.toFixed(3)}`;
  let sprite = cache.get(key);
  if (!sprite) {
    sprite = buildSprite(code, pixelRatio);
    cache.set(key, sprite);
  }
  const size = (RADIUS + PAD) * 2 * scale;
  ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
}

export const clearSprites = () => cache.clear();
