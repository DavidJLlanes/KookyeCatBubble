// Mochi de té verde: bola blandita espolvoreada con una hoja encima.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawMochi(ctx, s) {
  ellipsePath(ctx, 0, 0.12 * s, 0.84 * s, 0.7 * s);
  const g = ctx.createRadialGradient(-0.25 * s, -0.2 * s, 0.1 * s, 0, 0.1 * s, 0.9 * s);
  g.addColorStop(0, '#d9f7b0');
  g.addColorStop(1, '#6cc23a');
  fillStroke(ctx, g, '#2f7a17', 0.07 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  for (const [x, y] of [[-0.4, 0], [-0.1, 0.3], [0.3, 0.1], [0.45, 0.4], [-0.35, 0.45], [0.1, -0.05]]) {
    ellipsePath(ctx, x * s, y * s, 0.04 * s, 0.04 * s);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-0.05 * s, -0.5 * s);
  ctx.quadraticCurveTo(0.2 * s, -0.95 * s, 0.55 * s, -0.75 * s);
  ctx.quadraticCurveTo(0.3 * s, -0.4 * s, -0.05 * s, -0.5 * s);
  fillStroke(ctx, '#3fae4a', '#1c5a17', 0.05 * s);
}
