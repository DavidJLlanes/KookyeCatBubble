// Dibuja un gato completo. Sirve para Suki y para todas sus variantes.
// opts: { x, y, size, palette, mood: 'idle'|'happy'|'oops', look: {x, y}, time }
import { PATTERNS } from './patterns/index.js';
import { drawTail } from './tail.js';
import { drawBody, drawPaws } from './body.js';
import { drawEars, drawHead } from './head.js';
import { drawFace } from './face.js';
import { groundShadow } from './shading.js';

export function drawCat(ctx, opts) {
  const { x, y, size: s, palette, mood = 'idle', look = { x: 0, y: 0 }, time = 0 } = opts;
  const pattern = PATTERNS[palette.pattern] ?? PATTERNS.solid;
  const breathe = 1 + Math.sin(time * 2.2) * 0.012;
  const bounce = mood === 'happy' ? Math.abs(Math.sin(time * 9)) * 0.04 * s : 0;
  ctx.save();
  ctx.translate(x, y);
  groundShadow(ctx, s);
  ctx.translate(0, -bounce);
  ctx.scale(1, breathe);
  ctx.lineJoin = 'round';
  drawTail(ctx, s, palette, pattern.tailColor(palette), time);
  drawBody(ctx, s, palette, pattern);
  drawPaws(ctx, s, palette, pattern);
  drawEars(ctx, s, palette, pattern);
  drawHead(ctx, s, palette, pattern);
  drawFace(ctx, s, palette, { mood, look, time });
  ctx.restore();
}
