// Flan: cuerpo amarillo con caramelo que gotea, sobre un platito.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawFlan(ctx, s) {
  ellipsePath(ctx, 0, 0.78 * s, 0.95 * s, 0.2 * s);
  fillStroke(ctx, '#ffffff', '#c9a27a', s * 0.06);
  ctx.beginPath();
  ctx.moveTo(-0.72 * s, 0.72 * s);
  ctx.lineTo(-0.48 * s, -0.42 * s);
  ctx.quadraticCurveTo(0, -0.56 * s, 0.48 * s, -0.42 * s);
  ctx.lineTo(0.72 * s, 0.72 * s);
  ctx.quadraticCurveTo(0, 0.86 * s, -0.72 * s, 0.72 * s);
  const g = ctx.createLinearGradient(0, -0.5 * s, 0, 0.8 * s);
  g.addColorStop(0, '#ffe680');
  g.addColorStop(1, '#f5b72a');
  fillStroke(ctx, g, '#b97a12', s * 0.07);
  ctx.beginPath();
  ctx.moveTo(-0.5 * s, -0.38 * s);
  ctx.quadraticCurveTo(0, -0.62 * s, 0.5 * s, -0.38 * s);
  for (const [x, len] of [[0.42, 0.18], [0.2, 0.38], [-0.05, 0.22], [-0.3, 0.42], [-0.46, 0.14]]) {
    ctx.lineTo(x * s + 0.06 * s, -0.3 * s);
    ctx.quadraticCurveTo(x * s + 0.06 * s, (-0.3 + len) * s, x * s, (-0.3 + len) * s);
    ctx.quadraticCurveTo(x * s - 0.06 * s, (-0.3 + len) * s, x * s - 0.06 * s, -0.3 * s);
  }
  ctx.closePath();
  fillStroke(ctx, '#a8521a', '#6e300c', s * 0.05);
  ellipsePath(ctx, -0.2 * s, -0.44 * s, 0.12 * s, 0.04 * s, -0.1);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
}
