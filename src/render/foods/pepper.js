// Pimiento verde: tres lóbulos brillantes y rabito.
import { fillStroke, ellipsePath } from '../util/shapes.js';

export function drawPepper(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, -0.55 * s);
  ctx.bezierCurveTo(-0.95 * s, -0.75 * s, -0.95 * s, 0.6 * s, -0.4 * s, 0.85 * s);
  ctx.quadraticCurveTo(-0.2 * s, 0.95 * s, 0, 0.8 * s);
  ctx.quadraticCurveTo(0.2 * s, 0.95 * s, 0.4 * s, 0.85 * s);
  ctx.bezierCurveTo(0.95 * s, 0.6 * s, 0.95 * s, -0.75 * s, 0, -0.55 * s);
  const g = ctx.createRadialGradient(-0.25 * s, -0.2 * s, 0.05 * s, 0, 0.1 * s, 0.9 * s);
  g.addColorStop(0, '#8ff05a');
  g.addColorStop(1, '#2f8f1a');
  fillStroke(ctx, g, '#1c5a10', 0.07 * s);
  ctx.strokeStyle = 'rgba(28, 90, 16, 0.6)';
  ctx.lineWidth = 0.05 * s;
  for (const x of [-0.2, 0.2]) {
    ctx.beginPath();
    ctx.moveTo(x * s, -0.4 * s);
    ctx.quadraticCurveTo(x * 1.4 * s, 0.2 * s, x * s, 0.8 * s);
    ctx.stroke();
  }
  ctx.fillStyle = '#4a7a1a';
  ctx.fillRect(-0.07 * s, -0.95 * s, 0.14 * s, 0.42 * s);
  ellipsePath(ctx, -0.32 * s, -0.25 * s, 0.1 * s, 0.2 * s, 0.3);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fill();
}
