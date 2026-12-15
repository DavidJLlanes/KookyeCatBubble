// Tortilla de patatas: redonda, dorada, con una porción cortada.
import { fillStroke } from '../util/shapes.js';

export function drawTortilla(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 0.85 * s, -0.25 * Math.PI, 1.6 * Math.PI);
  ctx.closePath();
  const g = ctx.createRadialGradient(-0.2 * s, -0.2 * s, 0.1 * s, 0, 0, 0.9 * s);
  g.addColorStop(0, '#ffe680');
  g.addColorStop(0.75, '#f5c23a');
  g.addColorStop(1, '#c9861a');
  fillStroke(ctx, g, '#7a4a0c', 0.07 * s);
  // Corte: se ven las capas de patata.
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(-0.25 * Math.PI) * 0.85 * s, Math.sin(-0.25 * Math.PI) * 0.85 * s);
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(1.6 * Math.PI) * 0.85 * s, Math.sin(1.6 * Math.PI) * 0.85 * s);
  ctx.strokeStyle = '#fff3c4';
  ctx.lineWidth = 0.1 * s;
  ctx.stroke();
  ctx.fillStyle = 'rgba(200, 130, 30, 0.45)';
  for (const [x, y] of [[-0.4, 0.2], [0.1, 0.45], [-0.15, -0.35], [0.45, 0.15]]) {
    ctx.beginPath();
    ctx.ellipse(x * s, y * s, 0.12 * s, 0.06 * s, x, 0, Math.PI * 2);
    ctx.fill();
  }
}
