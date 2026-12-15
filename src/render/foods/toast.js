import { roundRectPath, fillStroke } from '../util/shapes.js';

function breadPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.68 * s, 0.78 * s);
  ctx.lineTo(-0.68 * s, -0.12 * s);
  ctx.bezierCurveTo(-1.02 * s, -0.55 * s, -0.6 * s, -0.98 * s, 0, -0.86 * s);
  ctx.bezierCurveTo(0.6 * s, -0.98 * s, 1.02 * s, -0.55 * s, 0.68 * s, -0.12 * s);
  ctx.lineTo(0.68 * s, 0.78 * s);
  ctx.closePath();
}

export function drawToast(ctx, s) {
  breadPath(ctx, s);
  fillStroke(ctx, '#b5652a', '#7a3f15', s * 0.07);
  ctx.save();
  ctx.scale(0.76, 0.76);
  ctx.translate(0, s * 0.04);
  breadPath(ctx, s);
  ctx.fillStyle = '#f7d28c';
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.rotate(-0.2);
  roundRectPath(ctx, -s * 0.24, -s * 0.12, s * 0.48, s * 0.34, s * 0.08);
  fillStroke(ctx, '#fff2a0', '#e6c35a', s * 0.04);
  ctx.restore();
}
