// Croquetas: dos cilindros empanados, uno partido con bechamel.
import { ellipsePath, fillStroke, roundRectPath } from '../util/shapes.js';

function crumbs(ctx, s, x, y) {
  ctx.fillStyle = 'rgba(120, 60, 10, 0.5)';
  for (const [dx, dy] of [[-0.2, -0.05], [0.1, 0.06], [0.25, -0.08], [-0.05, 0.1], [0.32, 0.08]]) {
    ellipsePath(ctx, (x + dx) * s, (y + dy) * s, 0.03 * s, 0.03 * s);
    ctx.fill();
  }
}

export function drawCroquette(ctx, s) {
  ctx.save();
  ctx.rotate(-0.35);
  roundRectPath(ctx, -0.75 * s, -0.62 * s, 1.3 * s, 0.5 * s, 0.25 * s);
  fillStroke(ctx, '#e8963a', '#7a3f0c', 0.06 * s);
  crumbs(ctx, s, -0.1, -0.37);
  roundRectPath(ctx, -0.55 * s, 0.05 * s, 1.0 * s, 0.5 * s, 0.25 * s);
  fillStroke(ctx, '#e8963a', '#7a3f0c', 0.06 * s);
  ellipsePath(ctx, 0.45 * s, 0.3 * s, 0.14 * s, 0.24 * s);
  fillStroke(ctx, '#fff6dc', '#c9a27a', 0.04 * s);
  crumbs(ctx, s, -0.15, 0.3);
  ctx.restore();
}
