// Ensaladera de cristal con lechuga, tomates cherry y pepino.
import { ellipsePath, circlePath, fillStroke } from '../util/shapes.js';

export function drawSalad(ctx, s) {
  ctx.fillStyle = '#3f9a22';
  for (let i = 0; i < 7; i++) {
    const x = -0.6 + i * 0.2;
    ellipsePath(ctx, x * s, (-0.05 - Math.sin(i) * 0.1) * s, 0.2 * s, 0.26 * s, x);
    ctx.fill();
  }
  ctx.fillStyle = '#7fd84a';
  for (let i = 0; i < 6; i++) {
    const x = -0.5 + i * 0.2;
    ellipsePath(ctx, x * s, (-0.1 + Math.cos(i) * 0.06) * s, 0.15 * s, 0.2 * s, -x);
    ctx.fill();
  }
  for (const [x, y] of [[-0.3, -0.2], [0.25, -0.25]]) {
    circlePath(ctx, x * s, y * s, 0.12 * s);
    fillStroke(ctx, '#ff3a2a', '#8a0a05', 0.03 * s);
  }
  circlePath(ctx, 0.02 * s, -0.08 * s, 0.11 * s);
  fillStroke(ctx, '#d8f8b0', '#3f8a1a', 0.04 * s);
  ctx.beginPath();
  ctx.moveTo(-0.8 * s, 0);
  ctx.quadraticCurveTo(-0.7 * s, 0.75 * s, 0, 0.75 * s);
  ctx.quadraticCurveTo(0.7 * s, 0.75 * s, 0.8 * s, 0);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, 0, 0.75 * s);
  g.addColorStop(0, 'rgba(220, 255, 240, 0.85)');
  g.addColorStop(1, 'rgba(150, 220, 200, 0.95)');
  fillStroke(ctx, g, '#2a7a5a', 0.05 * s);
  ellipsePath(ctx, -0.45 * s, 0.3 * s, 0.06 * s, 0.18 * s, 0.4);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fill();
}
