// Copa de helado de uva: copa de cristal, bolas moradas, sirope y galleta.
import { circlePath, fillStroke, roundRectPath } from '../util/shapes.js';

export function drawSundae(ctx, s) {
  roundRectPath(ctx, -0.35 * s, 0.82 * s, 0.7 * s, 0.14 * s, 0.07 * s);
  fillStroke(ctx, '#e8f4ff', '#7fa3c9', 0.05 * s);
  ctx.fillStyle = '#cfe6ff';
  ctx.fillRect(-0.06 * s, 0.45 * s, 0.12 * s, 0.4 * s);
  ctx.beginPath();
  ctx.moveTo(-0.75 * s, -0.05 * s);
  ctx.lineTo(0.75 * s, -0.05 * s);
  ctx.quadraticCurveTo(0.6 * s, 0.55 * s, 0, 0.55 * s);
  ctx.quadraticCurveTo(-0.6 * s, 0.55 * s, -0.75 * s, -0.05 * s);
  fillStroke(ctx, 'rgba(220, 240, 255, 0.95)', '#7fa3c9', 0.06 * s);
  for (const [x, y, r] of [[-0.35, -0.2, 0.34], [0.35, -0.2, 0.34], [0, -0.5, 0.38]]) {
    circlePath(ctx, x * s, y * s, r * s);
    fillStroke(ctx, '#b06bff', '#5a1a8c', 0.06 * s);
  }
  ctx.beginPath();
  ctx.moveTo(-0.3 * s, -0.75 * s);
  ctx.quadraticCurveTo(0, -0.95 * s, 0.32 * s, -0.72 * s);
  ctx.quadraticCurveTo(0.2 * s, -0.5 * s, 0.1 * s, -0.62 * s);
  ctx.quadraticCurveTo(-0.1 * s, -0.48 * s, -0.3 * s, -0.75 * s);
  ctx.fillStyle = '#5a1a8c';
  ctx.fill();
  ctx.save();
  ctx.rotate(0.5);
  roundRectPath(ctx, 0.05 * s, -0.95 * s, 0.14 * s, 0.5 * s, 0.05 * s);
  fillStroke(ctx, '#f2b45c', '#8a5320', 0.04 * s);
  ctx.restore();
}
