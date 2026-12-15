// Medio aguacate: piel oscura, pulpa verde clara y hueso.
import { circlePath, fillStroke } from '../util/shapes.js';

function pear(ctx, s, k) {
  ctx.beginPath();
  ctx.moveTo(0, -0.88 * s * k);
  ctx.bezierCurveTo(0.42 * s * k, -0.88 * s * k, 0.38 * s * k, -0.2 * s * k, 0.6 * s * k, 0.25 * s * k);
  ctx.bezierCurveTo(0.8 * s * k, 0.95 * s * k, -0.8 * s * k, 0.95 * s * k, -0.6 * s * k, 0.25 * s * k);
  ctx.bezierCurveTo(-0.38 * s * k, -0.2 * s * k, -0.42 * s * k, -0.88 * s * k, 0, -0.88 * s * k);
}

export function drawAvocado(ctx, s) {
  ctx.save();
  ctx.rotate(0.3);
  pear(ctx, s, 1);
  fillStroke(ctx, '#2f5a14', '#14300a', 0.07 * s);
  pear(ctx, s, 0.84);
  const g = ctx.createRadialGradient(0, 0.3 * s, 0.1 * s, 0, 0.2 * s, 0.8 * s);
  g.addColorStop(0, '#f5f7a0');
  g.addColorStop(1, '#9fd84a');
  ctx.fillStyle = g;
  ctx.fill();
  circlePath(ctx, 0, 0.32 * s, 0.26 * s);
  const p = ctx.createRadialGradient(-0.08 * s, 0.24 * s, 0.02 * s, 0, 0.32 * s, 0.26 * s);
  p.addColorStop(0, '#d9945a');
  p.addColorStop(1, '#7a3f14');
  fillStroke(ctx, p, '#4a2208', 0.04 * s);
  ctx.restore();
}
