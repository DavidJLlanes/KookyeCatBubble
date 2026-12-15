// Caché de burbujas y sombras pre-renderizadas a la resolución actual.
// Dibujar una imagen es mucho más barato que repetir degradados e iconos.
import { RADIUS } from '../config/game.js';
import { drawBubble, drawBubbleShadow } from './bubble.js';
import { foodWorld } from './foodSet.js';

const PAD = 4;
const SHADOW_PAD = RADIUS * 0.6;
const cache = new Map();

function buildSprite(draw, half, pixelRatio) {
  const size = half * 2;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(size * pixelRatio);
  canvas.height = canvas.width;
  const ctx = canvas.getContext('2d');
  ctx.scale(pixelRatio, pixelRatio);
  ctx.translate(half, half);
  draw(ctx);
  return canvas;
}

function cached(key, draw, half, pixelRatio) {
  let sprite = cache.get(key);
  if (!sprite) {
    sprite = buildSprite(draw, half, pixelRatio);
    cache.set(key, sprite);
  }
  return sprite;
}

function blit(ctx, sprite, half, x, y, scale) {
  const size = half * 2 * scale;
  ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
}

export function drawBubbleSprite(ctx, code, x, y, pixelRatio, scale = 1) {
  const half = RADIUS + PAD;
  const key = `${foodWorld()}:${code}@${pixelRatio.toFixed(3)}`;
  blit(ctx, cached(key, (c) => drawBubble(c, RADIUS, code), half, pixelRatio), half, x, y, scale);
}

export function drawShadowSprite(ctx, x, y, pixelRatio, scale = 1) {
  const half = RADIUS + SHADOW_PAD;
  const key = `shadow@${pixelRatio.toFixed(3)}`;
  blit(ctx, cached(key, (c) => drawBubbleShadow(c, RADIUS), half, pixelRatio), half, x, y, scale);
}

export const clearSprites = () => cache.clear();
