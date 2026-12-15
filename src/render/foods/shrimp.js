// Gamba: cuerpo curvado en segmentos, cola en abanico y antenas.
import { circlePath, fillStroke } from '../util/shapes.js';

export function drawShrimp(ctx, s) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Cuerpo: arco grueso.
  ctx.beginPath();
  ctx.arc(0.05 * s, 0.05 * s, 0.52 * s, Math.PI * 0.85, Math.PI * 2.15);
  ctx.lineWidth = 0.42 * s;
  ctx.strokeStyle = '#8c1f12';
  ctx.stroke();
  ctx.lineWidth = 0.32 * s;
  ctx.strokeStyle = '#ff6b4a';
  ctx.stroke();
  // Segmentos.
  ctx.strokeStyle = 'rgba(255, 220, 200, 0.85)';
  ctx.lineWidth = 0.05 * s;
  for (let a = Math.PI * 1.05; a < Math.PI * 2.05; a += Math.PI * 0.2) {
    const x = 0.05 * s + Math.cos(a) * 0.52 * s;
    const y = 0.05 * s + Math.sin(a) * 0.52 * s;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(a) * 0.14 * s, y - Math.sin(a) * 0.14 * s);
    ctx.lineTo(x + Math.cos(a) * 0.14 * s, y + Math.sin(a) * 0.14 * s);
    ctx.stroke();
  }
  // Cola en abanico (abajo a la derecha).
  ctx.beginPath();
  ctx.moveTo(0.58 * s, 0.12 * s);
  ctx.lineTo(0.95 * s, 0.42 * s);
  ctx.lineTo(0.62 * s, 0.6 * s);
  ctx.closePath();
  fillStroke(ctx, '#ff8a5c', '#8c1f12', 0.06 * s);
  // Cabeza, ojo y antenas (abajo a la izquierda).
  circlePath(ctx, -0.45 * s, 0.32 * s, 0.22 * s);
  fillStroke(ctx, '#ff7a55', '#8c1f12', 0.06 * s);
  circlePath(ctx, -0.5 * s, 0.26 * s, 0.06 * s);
  ctx.fillStyle = '#2a0a05';
  ctx.fill();
  ctx.strokeStyle = '#c23a20';
  ctx.lineWidth = 0.04 * s;
  for (const end of [[-0.95, 0.05], [-0.9, 0.55]]) {
    ctx.beginPath();
    ctx.moveTo(-0.6 * s, 0.3 * s);
    ctx.quadraticCurveTo(-0.8 * s, 0.3 * s, end[0] * s, end[1] * s);
    ctx.stroke();
  }
}
