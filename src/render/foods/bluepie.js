// Tarta de arándanos vista desde arriba: borde de masa, relleno y rejilla.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawBluePie(ctx, s) {
  circlePath(ctx, 0, 0, 0.8 * s);
  fillStroke(ctx, '#f0b860', '#8a5a1a', 0.05 * s);
  ctx.fillStyle = '#c8862a';
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
    circlePath(ctx, Math.cos(a) * 0.72 * s, Math.sin(a) * 0.72 * s, 0.05 * s);
    ctx.fill();
  }
  circlePath(ctx, 0, 0, 0.6 * s);
  const g = ctx.createRadialGradient(-0.15 * s, -0.15 * s, 0.05 * s, 0, 0, 0.6 * s);
  g.addColorStop(0, '#6a5aff');
  g.addColorStop(1, '#2a1a8a');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  circlePath(ctx, 0, 0, 0.6 * s);
  ctx.clip();
  ctx.fillStyle = '#f6c878';
  ctx.strokeStyle = '#a8701a';
  ctx.lineWidth = 0.03 * s;
  for (const d of [-0.36, 0, 0.36]) {
    ctx.fillRect(d * s - 0.07 * s, -0.6 * s, 0.14 * s, 1.2 * s);
    ctx.strokeRect(d * s - 0.07 * s, -0.6 * s, 0.14 * s, 1.2 * s);
    ctx.fillRect(-0.6 * s, d * s - 0.07 * s, 1.2 * s, 0.14 * s);
    ctx.strokeRect(-0.6 * s, d * s - 0.07 * s, 1.2 * s, 0.14 * s);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(-0.35 * s, -0.5 * s, 0.14 * s, 0.05 * s, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
}
