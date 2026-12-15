// Gatitos que ya han comido: salen de la burbuja con un salto y suben
// contentos con un corazón, mientras se desvanecen.
import { RADIUS } from '../config/game.js';
import { DINER_TIME } from '../game/effects.js';
import { drawHappyKitten } from './kittenBubble.js';

function heart(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.35);
  ctx.bezierCurveTo(x - size, y - size * 0.3, x - size * 0.45, y - size, x, y - size * 0.45);
  ctx.bezierCurveTo(x + size * 0.45, y - size, x + size, y - size * 0.3, x, y + size * 0.35);
  ctx.fillStyle = '#ff4f8b';
  ctx.fill();
  ctx.lineWidth = size * 0.22;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
}

export function drawDiners(ctx, diners) {
  for (const d of diners) {
    if (d.t < 0) continue;
    const k = d.t / DINER_TIME;
    const hop = Math.sin(Math.min(1, k * 2.5) * Math.PI) * 10;
    const y = d.y - k * 60 - hop;
    ctx.save();
    ctx.globalAlpha = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
    ctx.translate(d.x, y);
    ctx.scale(1 + Math.sin(k * 20) * 0.04, 1);
    drawHappyKitten(ctx, RADIUS, d.type);
    heart(ctx, RADIUS * 0.75, -RADIUS * 0.9, 6 + k * 3);
    ctx.restore();
  }
}
