// Bol de ramen: cuenco rojo con fideos, naruto, cebolleta y palillos.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

export function drawRamen(ctx, s) {
  ctx.strokeStyle = '#c9963a';
  ctx.lineWidth = 0.08 * s;
  ctx.lineCap = 'round';
  for (const dx of [0.1, 0.28]) {
    ctx.beginPath();
    ctx.moveTo(dx * s, -0.1 * s);
    ctx.lineTo((dx + 0.55) * s, -0.95 * s);
    ctx.stroke();
  }
  ellipsePath(ctx, 0, -0.05 * s, 0.86 * s, 0.26 * s);
  fillStroke(ctx, '#ffe2a8', '#8a5320', 0.06 * s);
  ctx.strokeStyle = '#f5c46b';
  ctx.lineWidth = 0.05 * s;
  for (const y of [-0.12, -0.02, 0.06]) {
    ctx.beginPath();
    ctx.moveTo(-0.6 * s, y * s);
    for (let x = -0.6; x <= 0.6; x += 0.15) ctx.quadraticCurveTo((x + 0.07) * s, (y - 0.05) * s, (x + 0.15) * s, y * s);
    ctx.stroke();
  }
  circlePath(ctx, -0.35 * s, -0.08 * s, 0.14 * s);
  fillStroke(ctx, '#ffffff', '#e8607a', 0.04 * s);
  ctx.fillStyle = '#4fae2c';
  for (const x of [0.25, 0.38, 0.5]) {
    circlePath(ctx, x * s, -0.12 * s, 0.05 * s);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-0.86 * s, -0.05 * s);
  ctx.quadraticCurveTo(-0.8 * s, 0.85 * s, 0, 0.85 * s);
  ctx.quadraticCurveTo(0.8 * s, 0.85 * s, 0.86 * s, -0.05 * s);
  ctx.quadraticCurveTo(0, 0.25 * s, -0.86 * s, -0.05 * s);
  fillStroke(ctx, '#e8302a', '#7a0f0a', 0.06 * s);
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 0.05 * s;
  ctx.beginPath();
  ctx.moveTo(-0.7 * s, 0.35 * s);
  ctx.quadraticCurveTo(0, 0.6 * s, 0.7 * s, 0.35 * s);
  ctx.stroke();
}
