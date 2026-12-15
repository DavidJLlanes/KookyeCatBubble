// Paellera con arroz amarillo, gambas, guisantes y limón.
import { ellipsePath, circlePath, fillStroke } from '../util/shapes.js';

export function drawPaella(ctx, s) {
  ctx.fillStyle = '#3a3a3a';
  for (const side of [-1, 1]) {
    ellipsePath(ctx, side * 0.86 * s, 0.05 * s, 0.13 * s, 0.07 * s);
    ctx.fill();
  }
  ellipsePath(ctx, 0, 0.08 * s, 0.82 * s, 0.6 * s);
  fillStroke(ctx, '#5a5a5a', '#2a2a2a', 0.05 * s);
  ellipsePath(ctx, 0, 0.02 * s, 0.72 * s, 0.5 * s);
  const g = ctx.createRadialGradient(-0.1 * s, -0.1 * s, 0.05 * s, 0, 0, 0.7 * s);
  g.addColorStop(0, '#ffe56a');
  g.addColorStop(1, '#f0a818');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#ff5a3a';
  ctx.lineWidth = 0.09 * s;
  ctx.lineCap = 'round';
  for (const [x, y, a] of [[-0.35, -0.12, 0], [0.3, 0.15, 2], [0.05, -0.28, 4]]) {
    ctx.beginPath();
    ctx.arc(x * s, y * s, 0.12 * s, a, a + 4);
    ctx.stroke();
  }
  ctx.fillStyle = '#4fb82a';
  for (const [x, y] of [[-0.1, 0.2], [0.4, -0.15], [-0.45, 0.18], [0.15, 0.02]]) {
    circlePath(ctx, x * s, y * s, 0.05 * s);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-0.1 * s, 0.38 * s);
  ctx.arc(-0.1 * s, 0.38 * s, 0.17 * s, Math.PI * 1.1, Math.PI * 1.9);
  ctx.closePath();
  fillStroke(ctx, '#fff27a', '#c9a800', 0.03 * s);
}
