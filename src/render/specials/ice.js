// Capa de hielo sobre una bola congelada: escarcha azulada, grietas y brillo.
import { circlePath } from '../util/shapes.js';

const CRACKS = [
  [[-0.1, -0.9], [-0.25, -0.45], [0.05, -0.2]],
  [[0.85, 0.2], [0.45, 0.25], [0.3, 0.55]],
  [[-0.8, 0.35], [-0.45, 0.3]],
];

export function drawIce(ctx, r) {
  circlePath(ctx, 0, 0, r);
  const frost = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r);
  frost.addColorStop(0, 'rgba(190, 235, 255, 0.55)');
  frost.addColorStop(1, 'rgba(120, 200, 255, 0.95)');
  ctx.fillStyle = frost;
  ctx.fill();
  // Faceta brillante de bloque de hielo.
  ctx.beginPath();
  ctx.moveTo(-r * 0.75, -r * 0.2);
  ctx.lineTo(-r * 0.35, -r * 0.75);
  ctx.lineTo(r * 0.1, -r * 0.85);
  ctx.lineTo(-r * 0.45, -r * 0.05);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = r * 0.07;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const crack of CRACKS) {
    ctx.beginPath();
    crack.forEach(([x, y], i) => (i ? ctx.lineTo(x * r, y * r) : ctx.moveTo(x * r, y * r)));
    ctx.stroke();
  }
  circlePath(ctx, 0, 0, r - r * 0.05);
  ctx.lineWidth = r * 0.1;
  ctx.strokeStyle = '#2f8fd8';
  ctx.stroke();
  drawFlake(ctx, r * 0.55, -r * 0.5, r * 0.22);
}

function drawFlake(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = s * 0.28;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-s, 0);
    ctx.lineTo(s, 0);
    ctx.stroke();
  }
  ctx.restore();
}
