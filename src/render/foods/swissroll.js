// Brazo gitano de té verde: rodaja de bizcocho con espiral de nata.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawSwissRoll(ctx, s) {
  circlePath(ctx, 0, 0, 0.86 * s);
  const g = ctx.createRadialGradient(-0.2 * s, -0.25 * s, 0.1 * s, 0, 0, 0.9 * s);
  g.addColorStop(0, '#b9ec7a');
  g.addColorStop(1, '#4fa52a');
  fillStroke(ctx, g, '#2c6a14', s * 0.08);
  ctx.beginPath();
  for (let t = 0; t <= Math.PI * 5; t += 0.12) {
    const r = 0.05 * s + (t / (Math.PI * 5)) * 0.62 * s;
    const x = Math.cos(t) * r;
    const y = Math.sin(t) * r;
    if (t === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = '#fffaf0';
  ctx.lineWidth = s * 0.15;
  ctx.lineCap = 'round';
  ctx.stroke();
  circlePath(ctx, 0, 0, 0.86 * s);
  ctx.strokeStyle = '#7ccb46';
  ctx.lineWidth = s * 0.06;
  ctx.stroke();
}
