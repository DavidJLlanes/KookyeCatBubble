// Gyozas: dos empanadillas con pliegues y la base tostada.
import { fillStroke } from '../util/shapes.js';

function gyoza(ctx, s, x, y, rot) {
  ctx.save();
  ctx.translate(x * s, y * s);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(-0.6 * s, 0.15 * s);
  ctx.quadraticCurveTo(0, -0.75 * s, 0.6 * s, 0.15 * s);
  ctx.quadraticCurveTo(0, 0.4 * s, -0.6 * s, 0.15 * s);
  const g = ctx.createLinearGradient(0, -0.5 * s, 0, 0.35 * s);
  g.addColorStop(0, '#fff3dc');
  g.addColorStop(0.7, '#f5d9a8');
  g.addColorStop(1, '#d9781f');
  fillStroke(ctx, g, '#8a4a14', 0.06 * s);
  ctx.strokeStyle = 'rgba(160, 110, 60, 0.7)';
  ctx.lineWidth = 0.04 * s;
  for (const px of [-0.3, -0.1, 0.1, 0.3]) {
    ctx.beginPath();
    ctx.moveTo(px * s, -0.3 * s);
    ctx.quadraticCurveTo((px + 0.06) * s, -0.15 * s, px * s, -0.02 * s);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawGyoza(ctx, s) {
  gyoza(ctx, s, -0.15, -0.3, -0.25);
  gyoza(ctx, s, 0.15, 0.35, 0.2);
}
