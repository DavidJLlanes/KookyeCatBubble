// Tetera azul con dibujo de olas, asa de bambú y vaso de té.
import { ellipsePath, fillStroke, roundRectPath } from '../util/shapes.js';

export function drawTeapot(ctx, s) {
  ctx.strokeStyle = '#a8743f';
  ctx.lineWidth = 0.08 * s;
  ctx.beginPath();
  ctx.arc(0, -0.25 * s, 0.5 * s, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0.55 * s, 0.05 * s);
  ctx.quadraticCurveTo(0.95 * s, -0.05 * s, 0.95 * s, -0.4 * s);
  ctx.lineWidth = 0.14 * s;
  ctx.strokeStyle = '#173d7a';
  ctx.stroke();
  ctx.lineWidth = 0.08 * s;
  ctx.strokeStyle = '#3a7fd9';
  ctx.stroke();
  ellipsePath(ctx, -0.05 * s, 0.2 * s, 0.66 * s, 0.52 * s);
  const g = ctx.createRadialGradient(-0.25 * s, 0, 0.05 * s, 0, 0.2 * s, 0.7 * s);
  g.addColorStop(0, '#8fc4ff');
  g.addColorStop(1, '#2a62c9');
  fillStroke(ctx, g, '#173d7a', 0.07 * s);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 0.05 * s;
  ctx.beginPath();
  ctx.moveTo(-0.55 * s, 0.25 * s);
  for (let x = -0.55; x < 0.45; x += 0.2) ctx.quadraticCurveTo((x + 0.1) * s, 0.12 * s, (x + 0.2) * s, 0.25 * s);
  ctx.stroke();
  roundRectPath(ctx, -0.3 * s, -0.38 * s, 0.5 * s, 0.1 * s, 0.05 * s);
  fillStroke(ctx, '#2a62c9', '#173d7a', 0.04 * s);
}
