// Corazón de gominola rojo con azúcar escarchado.
import { fillStroke } from '../util/shapes.js';

export function drawGummyHeart(ctx, size) {
  ctx.save();
  ctx.scale(1.12, 1.12);
  const s = size;
  ctx.beginPath();
  ctx.moveTo(0, 0.78 * s);
  ctx.bezierCurveTo(-0.95 * s, 0.1 * s, -0.75 * s, -0.8 * s, 0, -0.38 * s);
  ctx.bezierCurveTo(0.75 * s, -0.8 * s, 0.95 * s, 0.1 * s, 0, 0.78 * s);
  const g = ctx.createRadialGradient(-0.25 * s, -0.3 * s, 0.05 * s, 0, 0, 0.9 * s);
  g.addColorStop(0, '#ff8a9a');
  g.addColorStop(1, '#d81830');
  fillStroke(ctx, g, '#8a0a1a', 0.06 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (const [x, y] of [[-0.4, -0.2], [-0.1, 0.1], [0.3, -0.25], [0.2, 0.3], [-0.3, 0.2], [0.45, 0.05], [0, 0.5]]) {
    ctx.fillRect(x * s, y * s, 0.06 * s, 0.06 * s);
  }
  ctx.beginPath();
  ctx.ellipse(-0.38 * s, -0.4 * s, 0.14 * s, 0.07 * s, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fill();
  ctx.restore();
}
