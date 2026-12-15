// Cuña de queso con agujeros (icono del bloque de queso).
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawCheese(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-s * 0.85, s * 0.55);
  ctx.lineTo(s * 0.85, s * 0.55);
  ctx.lineTo(s * 0.85, -s * 0.1);
  ctx.lineTo(-s * 0.55, -s * 0.6);
  ctx.closePath();
  fillStroke(ctx, '#ffd84a', '#b37400', s * 0.08);
  ctx.beginPath();
  ctx.moveTo(-s * 0.55, -s * 0.6);
  ctx.lineTo(s * 0.85, -s * 0.1);
  ctx.lineTo(s * 0.6, -s * 0.28);
  ctx.closePath();
  fillStroke(ctx, '#fff0a8', '#b37400', s * 0.06);
  ctx.fillStyle = '#e0a520';
  for (const [x, y, r] of [[-0.35, 0.22, 0.15], [0.25, 0.05, 0.12], [0.5, 0.33, 0.09], [-0.05, 0.38, 0.07]]) {
    circlePath(ctx, x * s, y * s, r * s);
    ctx.fill();
  }
}
