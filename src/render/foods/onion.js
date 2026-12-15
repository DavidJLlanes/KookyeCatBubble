// Cebolla morada: bulbo con capas, tallito y aros cortados.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawOnion(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, -0.75 * s);
  ctx.bezierCurveTo(0.95 * s, -0.3 * s, 0.85 * s, 0.75 * s, 0, 0.75 * s);
  ctx.bezierCurveTo(-0.85 * s, 0.75 * s, -0.95 * s, -0.3 * s, 0, -0.75 * s);
  const g = ctx.createRadialGradient(-0.2 * s, -0.1 * s, 0.05 * s, 0, 0.1 * s, 0.85 * s);
  g.addColorStop(0, '#e2a8ff');
  g.addColorStop(1, '#8a2ac9');
  fillStroke(ctx, g, '#4a1280', 0.07 * s);
  ctx.strokeStyle = 'rgba(255, 230, 255, 0.7)';
  ctx.lineWidth = 0.04 * s;
  for (const k of [0.3, 0.6]) {
    ctx.beginPath();
    ctx.moveTo(0, -0.7 * s);
    ctx.bezierCurveTo(k * s, -0.2 * s, k * s, 0.6 * s, 0, 0.72 * s);
    ctx.moveTo(0, -0.7 * s);
    ctx.bezierCurveTo(-k * s, -0.2 * s, -k * s, 0.6 * s, 0, 0.72 * s);
    ctx.stroke();
  }
  ctx.strokeStyle = '#6fae3a';
  ctx.lineWidth = 0.08 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -0.75 * s);
  ctx.quadraticCurveTo(0.1 * s, -0.95 * s, 0.25 * s, -1.0 * s);
  ctx.stroke();
  ellipsePath(ctx, -0.3 * s, -0.2 * s, 0.08 * s, 0.18 * s, 0.4);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.fill();
}
