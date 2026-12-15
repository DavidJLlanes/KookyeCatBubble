// Pavo asado dorado sobre fuente, con muslos y chorreras de papel.
import { ellipsePath, circlePath, fillStroke } from '../util/shapes.js';

export function drawTurkey(ctx, s) {
  ellipsePath(ctx, 0, 0.5 * s, 0.85 * s, 0.22 * s);
  fillStroke(ctx, '#f4f0ea', '#a8a090', 0.05 * s);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 0.45 * s, -0.05 * s);
    ctx.rotate(side * -0.6);
    ellipsePath(ctx, 0, 0, 0.18 * s, 0.26 * s);
    fillStroke(ctx, '#d0701a', '#7a3a08', 0.05 * s);
    ctx.fillStyle = '#fff8ec';
    ctx.fillRect(-0.05 * s, -0.48 * s, 0.1 * s, 0.24 * s);
    circlePath(ctx, 0, -0.5 * s, 0.09 * s);
    fillStroke(ctx, '#ffffff', '#c0b8a8', 0.03 * s);
    ctx.restore();
  }
  ellipsePath(ctx, 0, 0.12 * s, 0.6 * s, 0.42 * s);
  const g = ctx.createRadialGradient(-0.2 * s, -0.1 * s, 0.05 * s, 0, 0.1 * s, 0.65 * s);
  g.addColorStop(0, '#ffc060');
  g.addColorStop(1, '#c8600f');
  fillStroke(ctx, g, '#7a3a08', 0.05 * s);
  ellipsePath(ctx, -0.2 * s, -0.08 * s, 0.18 * s, 0.07 * s, -0.4);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fill();
}
