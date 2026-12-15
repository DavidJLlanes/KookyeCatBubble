// Solo la cabeza de un gato (orejas, cara y expresión), centrada en (x, y).
// Sirve para los gatitos comensales y los marcadores pequeños.
import { PATTERNS } from './patterns/index.js';
import { HEAD } from './geometry.js';
import { drawEars, drawHead } from './head.js';
import { drawFace } from './face.js';

export function drawCatHead(ctx, opts) {
  const { x, y, size: s, palette, mood = 'idle', look = { x: 0, y: 0 }, time = 0.5 } = opts;
  const pattern = PATTERNS[palette.pattern] ?? PATTERNS.solid;
  ctx.save();
  ctx.translate(x, y - HEAD.y * s);
  ctx.lineJoin = 'round';
  drawEars(ctx, s, palette, pattern);
  drawHead(ctx, s, palette, pattern);
  drawFace(ctx, s, palette, { mood, look, time });
  ctx.restore();
}
