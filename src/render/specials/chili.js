// Guindilla roja con rabito verde (icono del picante).
import { fillStroke } from '../util/shapes.js';

export function drawChili(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-s * 0.55, -s * 0.45);
  ctx.bezierCurveTo(s * 0.2, -s * 0.75, s * 0.95, -s * 0.2, s * 0.55, s * 0.85);
  ctx.bezierCurveTo(s * 0.35, s * 0.1, -s * 0.1, -s * 0.05, -s * 0.55, -s * 0.15);
  ctx.closePath();
  fillStroke(ctx, '#ff2d1a', '#8f0d00', s * 0.08);
  ctx.beginPath();
  ctx.moveTo(-s * 0.3, -s * 0.48);
  ctx.bezierCurveTo(s * 0.15, -s * 0.6, s * 0.55, -s * 0.35, s * 0.55, s * 0.05);
  ctx.strokeStyle = 'rgba(255, 220, 200, 0.7)';
  ctx.lineWidth = s * 0.09;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-s * 0.55, -s * 0.3);
  ctx.quadraticCurveTo(-s * 0.85, -s * 0.45, -s * 0.75, -s * 0.85);
  ctx.strokeStyle = '#2f9a2a';
  ctx.lineWidth = s * 0.16;
  ctx.stroke();
}
