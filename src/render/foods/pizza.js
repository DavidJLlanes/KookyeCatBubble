// Porción de pizza margarita: masa dorada, tomate, mozzarella y albahaca.
import { circlePath, ellipsePath, fillStroke } from '../util/shapes.js';

export function drawPizza(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, 0.95 * s);
  ctx.lineTo(-0.82 * s, -0.55 * s);
  ctx.quadraticCurveTo(0, -0.95 * s, 0.82 * s, -0.55 * s);
  ctx.closePath();
  fillStroke(ctx, '#f2b45c', '#8a4a14', 0.07 * s);
  ctx.beginPath();
  ctx.moveTo(0, 0.72 * s);
  ctx.lineTo(-0.62 * s, -0.4 * s);
  ctx.quadraticCurveTo(0, -0.7 * s, 0.62 * s, -0.4 * s);
  ctx.closePath();
  ctx.fillStyle = '#e8402a';
  ctx.fill();
  ctx.fillStyle = '#fff6dc';
  for (const [x, y, r] of [[-0.25, -0.3, 0.14], [0.22, -0.28, 0.13], [0, 0.12, 0.13], [-0.05, -0.08, 0.06]]) {
    circlePath(ctx, x * s, y * s, r * s);
    ctx.fill();
  }
  ctx.fillStyle = '#2f8f2a';
  for (const [x, y, a] of [[0.1, -0.45, 0.6], [-0.12, 0.35, -0.5]]) {
    ellipsePath(ctx, x * s, y * s, 0.1 * s, 0.05 * s, a);
    ctx.fill();
  }
}
