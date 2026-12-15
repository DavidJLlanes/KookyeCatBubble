// Cazuelita azul de barro con frijoles negros y queso fresco.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawBeans(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.88 * s, -0.1 * s);
  ctx.quadraticCurveTo(-0.8 * s, 0.85 * s, 0, 0.85 * s);
  ctx.quadraticCurveTo(0.8 * s, 0.85 * s, 0.88 * s, -0.1 * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -0.1 * s, 0, 0.85 * s);
  g.addColorStop(0, '#5a9ae8');
  g.addColorStop(1, '#1f5aa8');
  fillStroke(ctx, g, '#0f2f66', 0.07 * s);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 0.05 * s;
  ctx.beginPath();
  ctx.moveTo(-0.7 * s, 0.3 * s);
  for (let x = -0.7; x < 0.6; x += 0.2) ctx.lineTo((x + 0.1) * s, 0.42 * s), ctx.lineTo((x + 0.2) * s, 0.3 * s);
  ctx.stroke();
  ellipsePath(ctx, 0, -0.12 * s, 0.86 * s, 0.24 * s);
  fillStroke(ctx, '#2a1a20', '#0c0810', 0.05 * s);
  ctx.fillStyle = '#4a3040';
  for (const [x, y] of [[-0.5, -0.12], [-0.2, -0.2], [0.1, -0.08], [0.4, -0.18], [0.55, -0.05], [-0.35, -0.02]]) {
    ellipsePath(ctx, x * s, y * s, 0.09 * s, 0.05 * s, x);
    ctx.fill();
  }
  ctx.fillStyle = '#ffffff';
  for (const [x, y] of [[-0.1, -0.22], [0.25, -0.15], [-0.4, -0.1]]) {
    ctx.fillRect(x * s, y * s, 0.1 * s, 0.07 * s);
  }
}
