// Dango: brocheta con tres bolitas de arroz (rosa, blanca y verde).
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawDango(ctx, s) {
  ctx.save();
  ctx.rotate(0.55);
  ctx.strokeStyle = '#c9963a';
  ctx.lineWidth = 0.1 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -1.0 * s);
  ctx.lineTo(0, 1.0 * s);
  ctx.stroke();
  const balls = [[-0.55, '#ff8fb8', '#b0406a'], [0, '#fffaf0', '#b8a890'], [0.55, '#8fe06a', '#3f8a1a']];
  for (const [y, fill, edge] of balls) {
    circlePath(ctx, 0, y * s, 0.3 * s);
    fillStroke(ctx, fill, edge, 0.06 * s);
    circlePath(ctx, -0.1 * s, (y - 0.1) * s, 0.07 * s);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();
  }
  ctx.restore();
}
