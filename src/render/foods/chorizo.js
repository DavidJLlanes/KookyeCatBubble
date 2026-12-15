// Chorizo: ristra curvada con atadura y dos rodajas con grasa marmolada.
import { circlePath, fillStroke } from '../util/shapes.js';

function slice(ctx, s, x, y) {
  circlePath(ctx, x * s, y * s, 0.26 * s);
  fillStroke(ctx, '#d9402a', '#7a1508', 0.05 * s);
  ctx.fillStyle = '#ffd9c2';
  for (const [dx, dy] of [[-0.08, -0.06], [0.09, 0.02], [-0.02, 0.1], [0.05, -0.12]]) {
    circlePath(ctx, (x + dx) * s, (y + dy) * s, 0.035 * s);
    ctx.fill();
  }
}

export function drawChorizo(ctx, s) {
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0.1 * s, 0.6 * s, 0.85 * s, Math.PI * 1.18, Math.PI * 1.72);
  ctx.lineWidth = 0.42 * s;
  ctx.strokeStyle = '#7a1508';
  ctx.stroke();
  ctx.lineWidth = 0.32 * s;
  ctx.strokeStyle = '#c8321e';
  ctx.stroke();
  ctx.strokeStyle = '#f0e0c0';
  ctx.lineWidth = 0.06 * s;
  ctx.beginPath();
  ctx.moveTo(-0.7 * s, -0.05 * s);
  ctx.lineTo(-0.85 * s, -0.3 * s);
  ctx.stroke();
  slice(ctx, s, -0.25, 0.55);
  slice(ctx, s, 0.35, 0.5);
}
