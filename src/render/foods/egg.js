import { circlePath, fillStroke } from '../util/shapes.js';

const LOBES = 9;

function whitePath(ctx, s) {
  ctx.beginPath();
  for (let i = 0; i <= LOBES; i++) {
    const a = (i / LOBES) * Math.PI * 2;
    const r = s * (0.88 + 0.1 * Math.sin(i * 2.3));
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else {
      const m = (a + ((i - 1) / LOBES) * Math.PI * 2) / 2;
      const cr = r * 1.12;
      ctx.quadraticCurveTo(Math.cos(m) * cr, Math.sin(m) * cr, x, y);
    }
  }
  ctx.closePath();
}

export function drawEgg(ctx, s) {
  whitePath(ctx, s);
  fillStroke(ctx, '#ffffff', '#d9cfc2', s * 0.06);
  const g = ctx.createRadialGradient(-s * 0.1, -s * 0.15, s * 0.05, 0, 0, s * 0.42);
  g.addColorStop(0, '#ffd84a');
  g.addColorStop(1, '#f39a12');
  circlePath(ctx, s * 0.04, -s * 0.02, s * 0.4);
  fillStroke(ctx, g, '#d97d0b', s * 0.05);
  circlePath(ctx, -s * 0.1, -s * 0.15, s * 0.1);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fill();
}
