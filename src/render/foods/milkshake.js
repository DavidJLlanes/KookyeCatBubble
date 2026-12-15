// Batido de mango: vaso alto, nata, pajita a rayas y cereza.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawMilkshake(ctx, s) {
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 0.12 * s;
  ctx.beginPath();
  ctx.moveTo(0.15 * s, -0.3 * s);
  ctx.lineTo(0.45 * s, -0.98 * s);
  ctx.stroke();
  ctx.strokeStyle = '#e8203a';
  ctx.setLineDash([0.08 * s, 0.1 * s]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(-0.5 * s, -0.3 * s);
  ctx.lineTo(0.5 * s, -0.3 * s);
  ctx.lineTo(0.36 * s, 0.95 * s);
  ctx.lineTo(-0.36 * s, 0.95 * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -0.3 * s, 0, 0.95 * s);
  g.addColorStop(0, '#ffc04d');
  g.addColorStop(1, '#ff8a1a');
  fillStroke(ctx, g, '#a34e00', 0.07 * s);
  ctx.beginPath();
  ctx.ellipse(0, -0.34 * s, 0.52 * s, 0.22 * s, 0, Math.PI, 0);
  ctx.ellipse(0, -0.45 * s, 0.32 * s, 0.2 * s, 0, 0, Math.PI, true);
  ctx.closePath();
  fillStroke(ctx, '#fff6ec', '#c9a27a', 0.05 * s);
  circlePath(ctx, -0.12 * s, -0.62 * s, 0.13 * s);
  fillStroke(ctx, '#e8203a', '#8c0f22', 0.04 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fillRect(-0.32 * s, -0.15 * s, 0.08 * s, 0.9 * s);
}
