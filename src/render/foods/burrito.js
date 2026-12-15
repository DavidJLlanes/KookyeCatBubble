// Burrito: tortilla enrollada y cortada, con relleno a la vista.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

export function drawBurrito(ctx, s) {
  ctx.save();
  ctx.rotate(-0.4);
  ctx.beginPath();
  ctx.moveTo(-0.85 * s, -0.4 * s);
  ctx.lineTo(0.45 * s, -0.42 * s);
  ctx.lineTo(0.45 * s, 0.42 * s);
  ctx.lineTo(-0.85 * s, 0.4 * s);
  ctx.quadraticCurveTo(-1.05 * s, 0, -0.85 * s, -0.4 * s);
  const g = ctx.createLinearGradient(0, -0.42 * s, 0, 0.42 * s);
  g.addColorStop(0, '#fff0c8');
  g.addColorStop(1, '#e8b46a');
  fillStroke(ctx, g, '#8a5a1a', 0.06 * s);
  ctx.strokeStyle = 'rgba(138, 90, 26, 0.5)';
  ctx.lineWidth = 0.04 * s;
  ctx.beginPath();
  ctx.moveTo(-0.6 * s, -0.4 * s);
  ctx.quadraticCurveTo(-0.3 * s, 0, -0.55 * s, 0.4 * s);
  ctx.stroke();
  ellipsePath(ctx, 0.45 * s, 0, 0.22 * s, 0.42 * s);
  fillStroke(ctx, '#fff0c8', '#8a5a1a', 0.05 * s);
  ellipsePath(ctx, 0.45 * s, 0, 0.16 * s, 0.34 * s);
  ctx.fillStyle = '#c9661a';
  ctx.fill();
  const bits = [[0.42, -0.18, '#4fae2c'], [0.5, 0.05, '#e8302a'], [0.4, 0.2, '#fff6dc'], [0.5, -0.05, '#5a2c0c']];
  for (const [x, y, c] of bits) {
    circlePath(ctx, x * s, y * s, 0.06 * s);
    ctx.fillStyle = c;
    ctx.fill();
  }
  ctx.restore();
}
