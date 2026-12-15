// Sándwich de helado: dos galletas azules con agujeritos y nata en medio.
import { roundRectPath, fillStroke, circlePath } from '../util/shapes.js';

function cookie(ctx, s, y) {
  roundRectPath(ctx, -0.82 * s, y, 1.64 * s, 0.42 * s, 0.14 * s);
  fillStroke(ctx, '#3a6fd9', '#173d7a', 0.07 * s);
  ctx.fillStyle = '#173d7a';
  for (const x of [-0.5, -0.17, 0.17, 0.5]) {
    circlePath(ctx, x * s, y + 0.21 * s, 0.05 * s);
    ctx.fill();
  }
}

export function drawIceSandwich(ctx, s) {
  ctx.save();
  ctx.rotate(-0.12);
  cookie(ctx, s, 0.18 * s);
  roundRectPath(ctx, -0.76 * s, -0.24 * s, 1.52 * s, 0.46 * s, 0.1 * s);
  fillStroke(ctx, '#ffffff', '#a9c4e6', 0.05 * s);
  cookie(ctx, s, -0.62 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  roundRectPath(ctx, -0.6 * s, -0.56 * s, 0.6 * s, 0.07 * s, 0.03 * s);
  ctx.fill();
  ctx.restore();
}
