// Sardina: pez azul plateado de perfil, con aleta, cola y ojo.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawSardine(ctx, s) {
  ctx.save();
  ctx.rotate(-0.25);
  ctx.scale(1.1, 1.3);
  ctx.beginPath();
  ctx.moveTo(0.55 * s, 0);
  ctx.lineTo(0.95 * s, -0.38 * s);
  ctx.lineTo(0.95 * s, 0.38 * s);
  ctx.closePath();
  fillStroke(ctx, '#3b7fd9', '#173d7a', 0.06 * s);
  ctx.beginPath();
  ctx.moveTo(-0.85 * s, 0);
  ctx.quadraticCurveTo(-0.3 * s, -0.55 * s, 0.6 * s, 0);
  ctx.quadraticCurveTo(-0.3 * s, 0.55 * s, -0.85 * s, 0);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -0.4 * s, 0, 0.4 * s);
  g.addColorStop(0, '#2a62c9');
  g.addColorStop(0.5, '#7fb6ff');
  g.addColorStop(1, '#e8f2ff');
  fillStroke(ctx, g, '#173d7a', 0.06 * s);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 0.05 * s;
  ctx.beginPath();
  ctx.moveTo(-0.45 * s, 0.02 * s);
  ctx.lineTo(0.4 * s, 0.02 * s);
  ctx.stroke();
  circlePath(ctx, -0.55 * s, -0.06 * s, 0.09 * s);
  fillStroke(ctx, '#ffffff', '#173d7a', 0.03 * s);
  circlePath(ctx, -0.55 * s, -0.06 * s, 0.045 * s);
  ctx.fillStyle = '#10213f';
  ctx.fill();
  ctx.restore();
}
