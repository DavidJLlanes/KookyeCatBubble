// Filete de salmón: rodaja naranja con vetas blancas y piel plateada.
import { fillStroke } from '../util/shapes.js';

function filletPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.85 * s, -0.2 * s);
  ctx.quadraticCurveTo(-0.6 * s, -0.75 * s, 0.1 * s, -0.62 * s);
  ctx.quadraticCurveTo(0.9 * s, -0.5 * s, 0.85 * s, 0.15 * s);
  ctx.quadraticCurveTo(0.75 * s, 0.7 * s, 0.05 * s, 0.62 * s);
  ctx.quadraticCurveTo(-0.85 * s, 0.55 * s, -0.85 * s, -0.2 * s);
  ctx.closePath();
}

export function drawSalmon(ctx, s) {
  ctx.save();
  ctx.translate(0, 0.08 * s);
  filletPath(ctx, s);
  fillStroke(ctx, '#c9d3dc', '#5a6470', 0.07 * s);
  ctx.scale(0.86, 0.82);
  filletPath(ctx, s);
  const g = ctx.createLinearGradient(0, -0.6 * s, 0, 0.6 * s);
  g.addColorStop(0, '#ffa36b');
  g.addColorStop(1, '#ff6a2a');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 245, 235, 0.9)';
  ctx.lineWidth = 0.08 * s;
  ctx.lineCap = 'round';
  for (const x of [-0.45, -0.1, 0.25, 0.55]) {
    ctx.beginPath();
    ctx.moveTo(x * s, -0.5 * s);
    ctx.quadraticCurveTo((x + 0.22) * s, 0, x * s, 0.5 * s);
    ctx.stroke();
  }
  ctx.restore();
}
