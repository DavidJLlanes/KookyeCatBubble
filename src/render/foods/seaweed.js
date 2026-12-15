// Alga: tres hojas onduladas que salen de una roca.
import { ellipsePath, fillStroke } from '../util/shapes.js';

function leaf(ctx, s, x, lean, height) {
  ctx.beginPath();
  ctx.moveTo((x - 0.12) * s, 0.6 * s);
  ctx.bezierCurveTo((x - 0.35 + lean) * s, 0.1 * s, (x + 0.2 + lean) * s, -0.3 * s, (x + lean) * s, -height * s);
  ctx.bezierCurveTo((x + 0.35 + lean) * s, -0.3 * s, (x + 0.1) * s, 0.1 * s, (x + 0.12) * s, 0.6 * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -height * s, 0, 0.6 * s);
  g.addColorStop(0, '#9be86a');
  g.addColorStop(1, '#2f8f2a');
  fillStroke(ctx, g, '#1c5a17', 0.06 * s);
}

export function drawSeaweed(ctx, s) {
  leaf(ctx, s, -0.38, -0.15, 0.7);
  leaf(ctx, s, 0.38, 0.15, 0.62);
  leaf(ctx, s, 0, 0.05, 0.92);
  ellipsePath(ctx, 0, 0.66 * s, 0.6 * s, 0.2 * s);
  fillStroke(ctx, '#b9a68a', '#6e5c44', 0.06 * s);
}
