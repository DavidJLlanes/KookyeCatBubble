// Cupcake: cápsula a rayas, nata en remolino y una cereza encima.
import { circlePath, fillStroke } from '../util/shapes.js';

function wrapper(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.7 * s, 0.05 * s);
  ctx.lineTo(0.7 * s, 0.05 * s);
  ctx.lineTo(0.5 * s, 0.9 * s);
  ctx.lineTo(-0.5 * s, 0.9 * s);
  ctx.closePath();
  fillStroke(ctx, '#ff5c7a', '#a3163a', s * 0.07);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = s * 0.07;
  for (const x of [-0.36, 0, 0.36]) {
    ctx.beginPath();
    ctx.moveTo(x * s, 0.14 * s);
    ctx.lineTo(x * 0.72 * s, 0.82 * s);
    ctx.stroke();
  }
}

function frosting(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.82 * s, 0.1 * s);
  ctx.bezierCurveTo(-0.95 * s, -0.25 * s, -0.55 * s, -0.4 * s, -0.42 * s, -0.32 * s);
  ctx.bezierCurveTo(-0.4 * s, -0.7 * s, 0.4 * s, -0.7 * s, 0.42 * s, -0.32 * s);
  ctx.bezierCurveTo(0.55 * s, -0.4 * s, 0.95 * s, -0.25 * s, 0.82 * s, 0.1 * s);
  ctx.closePath();
  fillStroke(ctx, '#fff3f6', '#e7a1b4', s * 0.06);
  ctx.strokeStyle = '#f6c6d3';
  ctx.lineWidth = s * 0.06;
  ctx.beginPath();
  ctx.moveTo(-0.6 * s, -0.08 * s);
  ctx.quadraticCurveTo(0, 0.08 * s, 0.6 * s, -0.08 * s);
  ctx.stroke();
}

export function drawCupcake(ctx, s) {
  wrapper(ctx, s);
  frosting(ctx, s);
  ctx.strokeStyle = '#3a8a2a';
  ctx.lineWidth = s * 0.06;
  ctx.beginPath();
  ctx.moveTo(0.02 * s, -0.68 * s);
  ctx.quadraticCurveTo(0.1 * s, -0.95 * s, 0.3 * s, -0.98 * s);
  ctx.stroke();
  circlePath(ctx, 0, -0.62 * s, 0.2 * s);
  fillStroke(ctx, '#e8203a', '#8c0f22', s * 0.06);
  circlePath(ctx, -0.07 * s, -0.69 * s, 0.06 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fill();
}
