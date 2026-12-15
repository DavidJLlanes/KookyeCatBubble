import { ellipsePath, fillStroke } from '../util/shapes.js';

const SEEDS = [[-0.32, -0.12], [0, -0.18], [0.32, -0.12], [-0.18, 0.18], [0.18, 0.18], [0, 0.5]];
const LEAVES = [-1.1, -0.4, 0.4, 1.1];

export function drawStrawberry(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.95);
  ctx.bezierCurveTo(-s * 0.95, s * 0.35, -s * 0.85, -s * 0.6, 0, -s * 0.42);
  ctx.bezierCurveTo(s * 0.85, -s * 0.6, s * 0.95, s * 0.35, 0, s * 0.95);
  fillStroke(ctx, '#e8283f', '#9c1426', s * 0.08);
  ctx.fillStyle = '#ffe27a';
  for (const [x, y] of SEEDS) {
    ellipsePath(ctx, x * s, y * s, s * 0.05, s * 0.08);
    ctx.fill();
  }
  ctx.fillStyle = '#3aa845';
  for (const a of LEAVES) {
    ctx.save();
    ctx.translate(0, -s * 0.48);
    ctx.rotate(a);
    ellipsePath(ctx, 0, -s * 0.14, s * 0.09, s * 0.2);
    ctx.fill();
    ctx.restore();
  }
}
