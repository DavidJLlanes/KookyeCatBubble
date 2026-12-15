// Tajada de sandía: media luna roja con corteza verde y pepitas.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawWatermelon(ctx, s) {
  ctx.save();
  ctx.translate(0, -0.25 * s);
  ctx.beginPath();
  ctx.arc(0, 0, 0.92 * s, 0, Math.PI);
  ctx.closePath();
  fillStroke(ctx, '#3f9a22', '#1c5a10', 0.07 * s);
  ctx.beginPath();
  ctx.arc(0, 0, 0.8 * s, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#e8ffd0';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 0.72 * s, 0, Math.PI);
  ctx.closePath();
  const g = ctx.createRadialGradient(0, 0, 0.1 * s, 0, 0, 0.72 * s);
  g.addColorStop(0, '#ff6a7a');
  g.addColorStop(1, '#e8203a');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.fillStyle = '#2a0a05';
  for (const [x, y] of [[-0.4, 0.2], [-0.15, 0.4], [0.15, 0.4], [0.4, 0.2], [0, 0.18]]) {
    ellipsePath(ctx, x * s, y * s, 0.04 * s, 0.07 * s, x);
    ctx.fill();
  }
  ctx.restore();
}
