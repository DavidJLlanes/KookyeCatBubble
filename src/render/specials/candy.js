// Caramelo de remolino blanco (icono del azúcar arcoíris).
import { circlePath } from '../util/shapes.js';

export function drawCandy(ctx, s) {
  circlePath(ctx, 0, 0, s * 0.62);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#ff4fa3';
  ctx.lineWidth = s * 0.13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 5; a += 0.2) {
    const r = (a / (Math.PI * 5)) * s * 0.55;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
