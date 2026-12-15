// Langosta roja con pinzas grandes y antenas.
import { ellipsePath, circlePath, fillStroke } from '../util/shapes.js';

function claw(ctx, s, side) {
  ctx.save();
  ctx.translate(side * 0.5 * s, -0.45 * s);
  ctx.rotate(side * 0.5);
  ellipsePath(ctx, 0, 0, 0.22 * s, 0.3 * s);
  fillStroke(ctx, '#f0402a', '#8a140a', 0.05 * s);
  ctx.beginPath();
  ctx.moveTo(0, -0.32 * s);
  ctx.lineTo(0, -0.05 * s);
  ctx.strokeStyle = '#8a140a';
  ctx.lineWidth = 0.05 * s;
  ctx.stroke();
  ctx.restore();
}

export function drawLobster(ctx, size) {
  ctx.save();
  ctx.scale(1.15, 1.15);
  const s = size;
  ctx.strokeStyle = '#c0200f';
  ctx.lineWidth = 0.04 * s;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 0.08 * s, -0.3 * s);
    ctx.quadraticCurveTo(side * 0.2 * s, -0.85 * s, side * 0.05 * s, -0.92 * s);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(side * 0.18 * s, -0.12 * s);
    ctx.lineTo(side * 0.48 * s, -0.25 * s);
    ctx.lineWidth = 0.08 * s;
    ctx.stroke();
    ctx.lineWidth = 0.04 * s;
  }
  claw(ctx, s, -1);
  claw(ctx, s, 1);
  for (let i = 3; i >= 0; i--) {
    ellipsePath(ctx, 0, 0.18 * s + i * 0.17 * s, (0.3 - i * 0.04) * s, 0.12 * s);
    fillStroke(ctx, '#e8302a', '#8a140a', 0.04 * s);
  }
  ellipsePath(ctx, 0, -0.05 * s, 0.26 * s, 0.32 * s);
  const g = ctx.createRadialGradient(-0.08 * s, -0.15 * s, 0.02 * s, 0, 0, 0.35 * s);
  g.addColorStop(0, '#ff8a6a');
  g.addColorStop(1, '#e02a1a');
  fillStroke(ctx, g, '#8a140a', 0.05 * s);
  ctx.fillStyle = '#2a0a05';
  circlePath(ctx, -0.1 * s, -0.22 * s, 0.045 * s);
  ctx.fill();
  circlePath(ctx, 0.1 * s, -0.22 * s, 0.045 * s);
  ctx.fill();
  ctx.restore();
}
