import { circlePath, fillStroke } from '../util/shapes.js';

function starPath(ctx, cx, cy, outer, inner, points) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function drawBlueberry(ctx, s) {
  const g = ctx.createRadialGradient(-s * 0.3, -s * 0.3, s * 0.1, 0, 0, s * 0.85);
  g.addColorStop(0, '#6f8cff');
  g.addColorStop(1, '#23338c');
  circlePath(ctx, 0, s * 0.05, s * 0.82);
  fillStroke(ctx, g, '#1a2466', s * 0.07);
  starPath(ctx, 0, -s * 0.38, s * 0.24, s * 0.1, 5);
  ctx.fillStyle = '#1b2566';
  ctx.fill();
  circlePath(ctx, -s * 0.36, -s * 0.05, s * 0.12);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fill();
}
