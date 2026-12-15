// Dos aceitunas negras con hueco de pimiento y una ramita.
import { ellipsePath, fillStroke } from '../util/shapes.js';

function olive(ctx, s, x, y, rot) {
  ellipsePath(ctx, x * s, y * s, 0.42 * s, 0.32 * s, rot);
  const g = ctx.createRadialGradient((x - 0.15) * s, (y - 0.12) * s, 0.04 * s, x * s, y * s, 0.45 * s);
  g.addColorStop(0, '#6a7aa8');
  g.addColorStop(1, '#1a2040');
  fillStroke(ctx, g, '#0c1024', 0.06 * s);
  ellipsePath(ctx, (x + 0.12) * s, y * s, 0.1 * s, 0.08 * s, rot);
  ctx.fillStyle = '#e8402a';
  ctx.fill();
}

export function drawOlive(ctx, s) {
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 0.06 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-0.6 * s, -0.8 * s);
  ctx.quadraticCurveTo(0, -0.7 * s, 0.55 * s, -0.85 * s);
  ctx.stroke();
  ctx.fillStyle = '#6fae3a';
  ellipsePath(ctx, -0.1 * s, -0.82 * s, 0.18 * s, 0.07 * s, -0.3);
  ctx.fill();
  olive(ctx, s, -0.3, -0.12, -0.4);
  olive(ctx, s, 0.3, 0.38, 0.3);
}
