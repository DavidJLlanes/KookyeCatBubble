// Comida decorativa flotando a los lados del camino (posiciones por semilla).
import { FOOD_CODES } from '../../config/foods.js';
import { createRng } from '../../core/rng.js';
import { RADIUS } from '../../config/game.js';
import { drawBubbleSprite } from '../../render/sprites.js';

const EVERY_PX = 150;
const SIZE = 40;

function bubbleCanvas(code, dpr) {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE * dpr;
  canvas.height = SIZE * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  drawBubbleSprite(ctx, code, SIZE / 2, SIZE / 2, dpr * (SIZE / (RADIUS * 2.4)), SIZE / (RADIUS * 2.4));
  return canvas;
}

export function createDecorations(nodes, height, seed = 3) {
  const rng = createRng(seed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const items = [];
  for (let y = 120; y < height - 40; y += EVERY_PX) {
    const nearest = nodes.reduce((a, b) => (Math.abs(b.y - y) < Math.abs(a.y - y) ? b : a));
    const side = nearest.x > 0.5 ? 0.08 + rng() * 0.12 : 0.8 + rng() * 0.12;
    const canvas = bubbleCanvas(FOOD_CODES[Math.floor(rng() * FOOD_CODES.length)], dpr);
    canvas.className = 'map-deco';
    canvas.style.left = `${side * 100}%`;
    canvas.style.top = `${y + rng() * 60}px`;
    canvas.style.setProperty('--s', (0.55 + rng() * 0.6).toFixed(2));
    canvas.style.animationDelay = `${-rng() * 6}s`;
    canvas.setAttribute('aria-hidden', 'true');
    items.push(canvas);
  }
  return items;
}
