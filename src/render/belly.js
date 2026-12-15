// Medidor de la barriga de Suki: tubo de cristal en la esquina inferior
// derecha que se llena de batido rosa. Con un pescadito encima; al llenarse
// brilla y late.
import { bellyRatio } from '../game/belly.js';
import { roundRectPath, circlePath } from './util/shapes.js';

const GAUGE = { x: 289, y: 452, w: 20, h: 74 };

function drawFish(ctx, x, y, s) {
  ctx.beginPath();
  ctx.ellipse(x - s * 0.15, y, s * 0.55, s * 0.36, 0, 0, Math.PI * 2);
  ctx.moveTo(x + s * 0.3, y);
  ctx.lineTo(x + s * 0.75, y - s * 0.35);
  ctx.lineTo(x + s * 0.75, y + s * 0.35);
  ctx.closePath();
  ctx.fillStyle = '#4aa8ff';
  ctx.fill();
  ctx.lineWidth = s * 0.14;
  ctx.strokeStyle = '#0f5aa3';
  ctx.stroke();
  circlePath(ctx, x - s * 0.42, y - s * 0.06, s * 0.09);
  ctx.fillStyle = '#0f3a6b';
  ctx.fill();
}

function drawTube(ctx, ratio) {
  const { x, y, w, h } = GAUGE;
  roundRectPath(ctx, x, y, w, h, w / 2);
  ctx.fillStyle = 'rgba(0, 40, 80, 0.35)';
  ctx.fill();
  if (ratio > 0) {
    const fillH = Math.max(w, (h - 4) * ratio);
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#ff7aa8');
    g.addColorStop(0.45, '#ffc1d6');
    g.addColorStop(1, '#ff4f8b');
    roundRectPath(ctx, x + 2, y + h - 2 - fillH, w - 4, fillH, (w - 4) / 2);
    ctx.fillStyle = g;
    ctx.fill();
  }
  roundRectPath(ctx, x + 4, y + 6, 4, h - 16, 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fill();
  roundRectPath(ctx, x, y, w, h, w / 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
}

export function drawBelly(ctx, state, time) {
  const ratio = bellyRatio(state.belly);
  const full = state.belly.full;
  const { x, y, w } = GAUGE;
  ctx.save();
  if (full) {
    ctx.shadowColor = 'rgba(255, 90, 150, 0.9)';
    ctx.shadowBlur = 10 + Math.sin(time * 6) * 4;
  }
  drawTube(ctx, ratio);
  ctx.restore();
  const pulse = full ? 1 + Math.sin(time * 6) * 0.08 : 1;
  circlePath(ctx, x + w / 2, y - 4, 11 * pulse);
  ctx.fillStyle = full ? '#ffd23a' : '#ffffff';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = full ? '#a85000' : '#e0457f';
  ctx.stroke();
  drawFish(ctx, x + w / 2, y - 4, 10 * pulse);
}
