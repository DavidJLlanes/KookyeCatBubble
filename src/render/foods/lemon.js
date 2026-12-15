// Rodaja de limón: corteza, gajos y brillo.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawLemon(ctx, s) {
  circlePath(ctx, 0, 0, 0.86 * s);
  fillStroke(ctx, '#ffd21f', '#9c7a00', 0.07 * s);
  circlePath(ctx, 0, 0, 0.72 * s);
  ctx.fillStyle = '#fffbe0';
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2 + 0.06;
    const a1 = ((i + 1) / 8) * Math.PI * 2 - 0.06;
    ctx.beginPath();
    ctx.moveTo(Math.cos((a0 + a1) / 2) * 0.1 * s, Math.sin((a0 + a1) / 2) * 0.1 * s);
    ctx.arc(0, 0, 0.64 * s, a0, a1);
    ctx.closePath();
    ctx.fillStyle = '#ffe14d';
    ctx.fill();
  }
  circlePath(ctx, 0, 0, 0.1 * s);
  ctx.fillStyle = '#fffbe0';
  ctx.fill();
}
