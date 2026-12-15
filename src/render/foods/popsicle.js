// Polo de limón: helado redondeado con mordisco y palito de madera.
import { roundRectPath, fillStroke, circlePath } from '../util/shapes.js';

export function drawPopsicle(ctx, s) {
  ctx.save();
  ctx.rotate(0.25);
  roundRectPath(ctx, -0.1 * s, 0.35 * s, 0.2 * s, 0.62 * s, 0.1 * s);
  fillStroke(ctx, '#e8c08a', '#8a5a2e', 0.05 * s);
  roundRectPath(ctx, -0.42 * s, -0.95 * s, 0.84 * s, 1.4 * s, 0.4 * s);
  const g = ctx.createLinearGradient(-0.4 * s, 0, 0.4 * s, 0);
  g.addColorStop(0, '#fff07a');
  g.addColorStop(1, '#f2c21a');
  fillStroke(ctx, g, '#9c7a00', 0.07 * s);
  // Mordisco
  circlePath(ctx, 0.42 * s, -0.78 * s, 0.17 * s);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  roundRectPath(ctx, -0.28 * s, -0.75 * s, 0.12 * s, 0.9 * s, 0.06 * s);
  ctx.fill();
  ctx.restore();
}
