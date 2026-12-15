// Burbuja de un gatito comensal: cristal claro con el gatito dentro, boca
// abierta de hambre y mirando hacia arriba a la comida.
import { KITTENS } from '../config/diners.js';
import { CATS } from '../config/cats.js';
import { drawCatHead } from './cat/drawCatHead.js';
import { circlePath, ellipsePath } from './util/shapes.js';

function drawGlass(ctx, r) {
  const body = ctx.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.55, '#ffe9f3');
  body.addColorStop(1, '#ffb3d1');
  circlePath(ctx, 0, 0, r);
  ctx.fillStyle = body;
  ctx.fill();
}

function drawRim(ctx, r) {
  ellipsePath(ctx, -r * 0.3, -r * 0.55, r * 0.4, r * 0.17, -0.35);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fill();
  circlePath(ctx, 0, 0, r - r * 0.04);
  ctx.lineWidth = r * 0.09;
  ctx.strokeStyle = '#e0457f';
  ctx.stroke();
}

export function drawKittenBubble(ctx, r, code, mood = 'oops') {
  const palette = CATS[KITTENS[code]];
  if (!palette) return;
  drawGlass(ctx, r);
  ctx.save();
  circlePath(ctx, 0, 0, r * 0.94);
  ctx.clip();
  drawCatHead(ctx, { x: 0, y: r * 0.16, size: r * 1.75, palette, mood, look: { x: 0, y: -0.8 } });
  ctx.restore();
  drawRim(ctx, r);
}

// Gatito ya alimentado, fuera de la burbuja (para el efecto de despedida).
export function drawHappyKitten(ctx, r, code) {
  const palette = CATS[KITTENS[code]];
  if (palette) drawCatHead(ctx, { x: 0, y: 0, size: r * 1.6, palette, mood: 'happy' });
}
