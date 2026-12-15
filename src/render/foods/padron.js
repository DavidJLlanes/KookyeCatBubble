// Pimientos de Padrón: tres pimientitos arrugados con sal gorda.
import { fillStroke } from '../util/shapes.js';

function pepper(ctx, s, x, y, rot, len) {
  ctx.save();
  ctx.translate(x * s, y * s);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(-0.15 * s, -len * s);
  ctx.quadraticCurveTo(-0.24 * s, 0, -0.02 * s, len * s);
  ctx.quadraticCurveTo(0.24 * s, 0.1 * s, 0.15 * s, -len * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(-0.2 * s, 0, 0.2 * s, 0);
  g.addColorStop(0, '#9be86a');
  g.addColorStop(1, '#2f8f1a');
  fillStroke(ctx, g, '#1c5a10', 0.05 * s);
  ctx.fillStyle = '#6a8a2a';
  ctx.fillRect(-0.05 * s, -(len + 0.18) * s, 0.1 * s, 0.2 * s);
  ctx.restore();
}

export function drawPadron(ctx, s) {
  pepper(ctx, s, -0.45, 0.05, -0.35, 0.62);
  pepper(ctx, s, 0.45, 0.05, 0.35, 0.62);
  pepper(ctx, s, 0, 0.1, 0, 0.72);
  ctx.fillStyle = '#ffffff';
  for (const [x, y] of [[-0.4, -0.1], [0.05, -0.2], [0.42, 0.2], [-0.1, 0.4], [0.3, -0.3]]) {
    ctx.fillRect(x * s, y * s, 0.06 * s, 0.06 * s);
  }
}
