// Caramelo envuelto en papel amarillo con lazos a los lados.
import { ellipsePath, fillStroke } from '../util/shapes.js';

function bow(ctx, s, side) {
  ctx.beginPath();
  ctx.moveTo(side * 0.4 * s, 0);
  ctx.lineTo(side * 0.92 * s, -0.42 * s);
  ctx.quadraticCurveTo(side * 0.78 * s, 0, side * 0.92 * s, 0.42 * s);
  ctx.closePath();
  fillStroke(ctx, '#ffe066', '#b38a00', 0.05 * s);
  ctx.strokeStyle = 'rgba(179, 138, 0, 0.6)';
  ctx.beginPath();
  ctx.moveTo(side * 0.45 * s, 0);
  ctx.lineTo(side * 0.82 * s, -0.2 * s);
  ctx.moveTo(side * 0.45 * s, 0);
  ctx.lineTo(side * 0.82 * s, 0.2 * s);
  ctx.stroke();
}

export function drawCandy(ctx, size) {
  ctx.save();
  ctx.scale(1.08, 1.08);
  const s = size;
  bow(ctx, s, -1);
  bow(ctx, s, 1);
  ellipsePath(ctx, 0, 0, 0.5 * s, 0.4 * s);
  const g = ctx.createLinearGradient(0, -0.4 * s, 0, 0.4 * s);
  g.addColorStop(0, '#fff3a0');
  g.addColorStop(1, '#ffc21a');
  fillStroke(ctx, g, '#b38a00', 0.06 * s);
  ctx.strokeStyle = '#ff8a1a';
  ctx.lineWidth = 0.08 * s;
  for (const x of [-0.22, 0.02, 0.26]) {
    ctx.beginPath();
    ctx.moveTo((x - 0.08) * s, -0.34 * s);
    ctx.lineTo((x + 0.08) * s, 0.34 * s);
    ctx.stroke();
  }
  ellipsePath(ctx, -0.2 * s, -0.2 * s, 0.14 * s, 0.06 * s, -0.3);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.fill();
  ctx.restore();
}
