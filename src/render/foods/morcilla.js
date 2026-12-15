// Morcilla de León: tripa oscura brillante y rodaja con arroz.
import { circlePath, ellipsePath, fillStroke } from '../util/shapes.js';

export function drawMorcilla(ctx, s) {
  ellipsePath(ctx, -0.12 * s, -0.2 * s, 0.75 * s, 0.4 * s, -0.4);
  const g = ctx.createLinearGradient(0, -0.6 * s, 0, 0.2 * s);
  g.addColorStop(0, '#5a4a6a');
  g.addColorStop(1, '#1a1220');
  fillStroke(ctx, g, '#0c0810', 0.06 * s);
  ellipsePath(ctx, -0.35 * s, -0.38 * s, 0.25 * s, 0.07 * s, -0.4);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fill();
  circlePath(ctx, 0.35 * s, 0.4 * s, 0.42 * s);
  fillStroke(ctx, '#3a2030', '#0c0810', 0.06 * s);
  ctx.fillStyle = '#e8dcc8';
  for (const [x, y] of [[0.2, 0.3], [0.45, 0.25], [0.3, 0.55], [0.55, 0.5], [0.4, 0.4], [0.18, 0.5]]) {
    ellipsePath(ctx, x * s, y * s, 0.05 * s, 0.03 * s, x * 3);
    ctx.fill();
  }
}
