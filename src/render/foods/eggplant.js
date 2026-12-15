// Berenjena: cuerpo morado alargado y caperuza verde.
import { fillStroke, ellipsePath } from '../util/shapes.js';

export function drawEggplant(ctx, s) {
  ctx.save();
  ctx.rotate(-0.6);
  ctx.beginPath();
  ctx.moveTo(0, -0.62 * s);
  ctx.bezierCurveTo(-0.42 * s, -0.55 * s, -0.25 * s, 0.1 * s, -0.48 * s, 0.55 * s);
  ctx.bezierCurveTo(-0.6 * s, 1.05 * s, 0.6 * s, 1.05 * s, 0.48 * s, 0.55 * s);
  ctx.bezierCurveTo(0.25 * s, 0.1 * s, 0.42 * s, -0.55 * s, 0, -0.62 * s);
  const g = ctx.createLinearGradient(-0.5 * s, 0, 0.5 * s, 0);
  g.addColorStop(0, '#c48bff');
  g.addColorStop(0.5, '#7a2ac9');
  g.addColorStop(1, '#4a1280');
  fillStroke(ctx, g, '#2e0a52', 0.07 * s);
  ctx.beginPath();
  ctx.moveTo(-0.32 * s, -0.48 * s);
  ctx.quadraticCurveTo(0, -0.85 * s, 0.32 * s, -0.48 * s);
  ctx.lineTo(0.18 * s, -0.36 * s);
  ctx.lineTo(0, -0.46 * s);
  ctx.lineTo(-0.18 * s, -0.36 * s);
  ctx.closePath();
  fillStroke(ctx, '#4fae2c', '#1c5a10', 0.05 * s);
  ctx.fillStyle = '#4a7a1a';
  ctx.fillRect(-0.05 * s, -0.98 * s, 0.1 * s, 0.32 * s);
  ellipsePath(ctx, -0.22 * s, 0.35 * s, 0.07 * s, 0.22 * s, 0.15);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.fill();
  ctx.restore();
}
