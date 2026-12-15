// Cucurucho: barquillo a cuadros con dos bolas de fresa y nata.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawCone(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.45 * s, 0.05 * s);
  ctx.lineTo(0.45 * s, 0.05 * s);
  ctx.lineTo(0, 0.98 * s);
  ctx.closePath();
  fillStroke(ctx, '#f2b45c', '#8a5320', 0.07 * s);
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(138, 83, 32, 0.55)';
  ctx.lineWidth = 0.05 * s;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 0.25 * s - 0.5 * s, 0);
    ctx.lineTo(i * 0.25 * s + 0.5 * s, s);
    ctx.moveTo(i * 0.25 * s + 0.5 * s, 0);
    ctx.lineTo(i * 0.25 * s - 0.5 * s, s);
    ctx.stroke();
  }
  ctx.restore();
  circlePath(ctx, 0, -0.12 * s, 0.46 * s);
  fillStroke(ctx, '#ff7a96', '#a3163a', 0.07 * s);
  circlePath(ctx, 0.05 * s, -0.6 * s, 0.34 * s);
  fillStroke(ctx, '#fff6ec', '#c9a27a', 0.06 * s);
  circlePath(ctx, -0.14 * s, -0.24 * s, 0.09 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fill();
}
