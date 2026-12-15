// Dónut con glaseado morado y fideos de colores.
import { circlePath, fillStroke } from '../util/shapes.js';

const SPRINKLES = [
  [-0.5, -0.3, 0.6, '#fff36b'], [0.1, -0.62, -0.4, '#ffffff'], [0.52, -0.28, 1.1, '#6ff0ff'],
  [0.5, 0.3, -0.8, '#fff36b'], [-0.1, 0.6, 0.3, '#ff8fb8'], [-0.55, 0.25, -1.2, '#6ff0ff'],
  [-0.3, -0.58, 1.4, '#ff8fb8'], [0.3, 0.56, 1.6, '#ffffff'],
];

function glaze(ctx, s) {
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const r = (0.8 + (i % 2 ? 0.05 : -0.02)) * s;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
}

export function drawDonut(ctx, s) {
  circlePath(ctx, 0, 0.06 * s, 0.92 * s);
  fillStroke(ctx, '#e8a25a', '#8a4b1c', s * 0.07);
  glaze(ctx, s);
  const g = ctx.createRadialGradient(-0.25 * s, -0.3 * s, 0.1 * s, 0, 0, 0.9 * s);
  g.addColorStop(0, '#e2a8ff');
  g.addColorStop(1, '#9a3de6');
  fillStroke(ctx, g, '#5e1a9c', s * 0.05);
  ctx.lineCap = 'round';
  ctx.lineWidth = s * 0.09;
  for (const [x, y, rot, color] of SPRINKLES) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x * s - Math.cos(rot) * 0.08 * s, y * s - Math.sin(rot) * 0.08 * s);
    ctx.lineTo(x * s + Math.cos(rot) * 0.08 * s, y * s + Math.sin(rot) * 0.08 * s);
    ctx.stroke();
  }
  circlePath(ctx, 0, 0, 0.26 * s);
  fillStroke(ctx, '#fff5e6', '#5e1a9c', s * 0.06);
}
