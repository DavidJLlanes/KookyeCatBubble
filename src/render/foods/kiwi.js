import { circlePath, ellipsePath, fillStroke } from '../util/shapes.js';

const SEEDS = 10;

export function drawKiwi(ctx, s) {
  circlePath(ctx, 0, 0, s * 0.86);
  fillStroke(ctx, '#7a5527', '#5a3c17', s * 0.06);
  circlePath(ctx, 0, 0, s * 0.74);
  ctx.fillStyle = '#5fbf2f';
  ctx.fill();
  circlePath(ctx, 0, 0, s * 0.44);
  ctx.fillStyle = '#b6e27a';
  ctx.fill();
  ellipsePath(ctx, 0, 0, s * 0.2, s * 0.14);
  ctx.fillStyle = '#fffbe2';
  ctx.fill();
  ctx.fillStyle = '#1d1a12';
  for (let i = 0; i < SEEDS; i++) {
    const a = (i / SEEDS) * Math.PI * 2;
    ellipsePath(ctx, Math.cos(a) * s * 0.34, Math.sin(a) * s * 0.34, s * 0.07, s * 0.035, a);
    ctx.fill();
  }
}
