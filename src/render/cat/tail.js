// Cola gruesa con anillos (rayas mediante trazo discontinuo). Se balancea.
import { outlineWidth } from './geometry.js';

function tailPath(ctx, s, sway) {
  ctx.beginPath();
  ctx.moveTo(0.28 * s, -0.08 * s);
  ctx.bezierCurveTo(0.62 * s, -0.04 * s, 0.68 * s, -0.4 * s, (0.5 + sway) * s, -0.6 * s);
}

export function drawTail(ctx, s, palette, color, time) {
  const sway = Math.sin(time * 1.6) * 0.05;
  const width = 0.13 * s;
  ctx.lineCap = 'round';
  tailPath(ctx, s, sway);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = width + outlineWidth(s) * 2;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.save();
  ctx.lineCap = 'butt';
  ctx.setLineDash([0.05 * s, 0.065 * s]);
  ctx.lineDashOffset = -0.12 * s;
  ctx.strokeStyle = palette.stripe;
  ctx.lineWidth = width * 0.92;
  tailPath(ctx, s, sway);
  ctx.stroke();
  ctx.restore();
}
