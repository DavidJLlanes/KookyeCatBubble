// Piruleta de espiral azul y blanca con palo.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawLollipop(ctx, s) {
  ctx.fillStyle = '#fff8ec';
  ctx.strokeStyle = '#b8a890';
  ctx.lineWidth = 0.04 * s;
  ctx.beginPath();
  ctx.rect(-0.06 * s, 0.2 * s, 0.12 * s, 0.7 * s);
  ctx.fill();
  ctx.stroke();
  const r = 0.6 * s;
  const cy = -0.18 * s;
  circlePath(ctx, 0, cy, r);
  fillStroke(ctx, '#3a8cff', '#1a4aa8', 0.06 * s);
  ctx.save();
  circlePath(ctx, 0, cy, r - 0.03 * s);
  ctx.clip();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 0.13 * s;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 6; a += 0.15) {
    const d = (a / (Math.PI * 6)) * r;
    ctx.lineTo(Math.cos(a) * d, cy + Math.sin(a) * d);
  }
  ctx.stroke();
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(-0.25 * s, -0.45 * s, 0.15 * s, 0.07 * s, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fill();
}
