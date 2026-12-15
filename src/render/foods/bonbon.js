// Bombón de chocolate en cápsula morada con lazo de papel brillante.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawBonbon(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.72 * s, 0.1 * s);
  for (let i = 0; i <= 8; i++) {
    const x = -0.72 + (i * 1.44) / 8;
    ctx.lineTo(x * s, (i % 2 ? 0.05 : 0.1) * s);
  }
  ctx.lineTo(0.55 * s, 0.75 * s);
  ctx.lineTo(-0.55 * s, 0.75 * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(-0.7 * s, 0, 0.7 * s, 0);
  g.addColorStop(0, '#7a2ad8');
  g.addColorStop(0.5, '#c58aff');
  g.addColorStop(1, '#6a1ac0');
  fillStroke(ctx, g, '#3e0a80', 0.05 * s);
  ctx.strokeStyle = 'rgba(62, 10, 128, 0.5)';
  ctx.lineWidth = 0.04 * s;
  for (const x of [-0.3, 0, 0.3]) {
    ctx.beginPath();
    ctx.moveTo(x * 1.2 * s, 0.12 * s);
    ctx.lineTo(x * s, 0.72 * s);
    ctx.stroke();
  }
  circlePath(ctx, 0, -0.12 * s, 0.55 * s);
  const c = ctx.createRadialGradient(-0.2 * s, -0.35 * s, 0.05 * s, 0, -0.1 * s, 0.6 * s);
  c.addColorStop(0, '#a8643a');
  c.addColorStop(1, '#4a2310');
  fillStroke(ctx, c, '#2a1206', 0.05 * s);
  ctx.strokeStyle = '#f0c8ff';
  ctx.lineWidth = 0.07 * s;
  ctx.beginPath();
  ctx.moveTo(-0.3 * s, -0.2 * s);
  ctx.quadraticCurveTo(-0.15 * s, -0.35 * s, 0, -0.2 * s);
  ctx.quadraticCurveTo(0.15 * s, -0.05 * s, 0.3 * s, -0.2 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-0.25 * s, -0.42 * s, 0.12 * s, 0.05 * s, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
}
