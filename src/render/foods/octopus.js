// Pulpo: cabeza redonda morada, ojos y cuatro tentáculos rizados.
import { circlePath, ellipsePath, fillStroke } from '../util/shapes.js';

export function drawOctopus(ctx, s) {
  ctx.lineCap = 'round';
  for (const [x, dir] of [[-0.5, -1], [-0.18, -1], [0.18, 1], [0.5, 1]]) {
    ctx.beginPath();
    ctx.moveTo(x * s, 0.1 * s);
    ctx.quadraticCurveTo((x + dir * 0.05) * s, 0.6 * s, (x + dir * 0.3) * s, 0.72 * s);
    ctx.quadraticCurveTo((x + dir * 0.45) * s, 0.75 * s, (x + dir * 0.38) * s, 0.6 * s);
    ctx.lineWidth = 0.24 * s;
    ctx.strokeStyle = '#5a1a8c';
    ctx.stroke();
    ctx.lineWidth = 0.15 * s;
    ctx.strokeStyle = '#b86bff';
    ctx.stroke();
  }
  ellipsePath(ctx, 0, -0.2 * s, 0.68 * s, 0.62 * s);
  const g = ctx.createRadialGradient(-0.2 * s, -0.45 * s, 0.05 * s, 0, -0.2 * s, 0.7 * s);
  g.addColorStop(0, '#e2b8ff');
  g.addColorStop(1, '#9a3de6');
  fillStroke(ctx, g, '#5a1a8c', 0.07 * s);
  for (const x of [-0.24, 0.24]) {
    circlePath(ctx, x * s, -0.12 * s, 0.13 * s);
    fillStroke(ctx, '#ffffff', '#5a1a8c', 0.04 * s);
    circlePath(ctx, x * s, -0.1 * s, 0.065 * s);
    ctx.fillStyle = '#2a0a40';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0.04 * s, 0.1 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#5a1a8c';
  ctx.lineWidth = 0.05 * s;
  ctx.stroke();
}
