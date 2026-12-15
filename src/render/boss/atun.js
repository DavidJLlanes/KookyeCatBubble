// El Capitán Atún: atún enorme sobre una bandeja de hielo, con gorra de
// capitán. Se aplasta y cierra los ojos al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath, roundRectPath } from '../util/shapes.js';

function tray(ctx, w) {
  roundRectPath(ctx, -w * 0.48, -8, w * 0.96, 14, 7);
  fillStroke(ctx, '#e6f6ff', '#7fb3d6', 2.5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  for (let x = -0.42; x < 0.45; x += 0.11) {
    ctx.beginPath();
    ctx.moveTo(x * w, -8);
    ctx.lineTo((x + 0.04) * w, -14);
    ctx.lineTo((x + 0.08) * w, -8);
    ctx.fill();
  }
}

function body(ctx, w, h, colors) {
  // Cola
  ctx.beginPath();
  ctx.moveTo(w * 0.32, -h * 0.5);
  ctx.lineTo(w * 0.5, -h * 0.95);
  ctx.lineTo(w * 0.44, -h * 0.5);
  ctx.lineTo(w * 0.5, -h * 0.05);
  ctx.closePath();
  fillStroke(ctx, colors.back, colors.edge, 2.5);
  // Cuerpo
  ellipsePath(ctx, -w * 0.04, -h * 0.5, w * 0.4, h * 0.42);
  const g = ctx.createLinearGradient(0, -h * 0.92, 0, -h * 0.08);
  g.addColorStop(0, colors.back);
  g.addColorStop(0.55, colors.side);
  g.addColorStop(1, colors.belly);
  fillStroke(ctx, g, colors.edge, 2.5);
  // Aleta
  ctx.beginPath();
  ctx.moveTo(w * 0.02, -h * 0.42);
  ctx.quadraticCurveTo(w * 0.16, -h * 0.38, w * 0.12, -h * 0.22);
  ctx.quadraticCurveTo(w * 0.06, -h * 0.32, w * 0.02, -h * 0.42);
  fillStroke(ctx, colors.fin, colors.edge, 2);
}

function hat(ctx, w, h, colors) {
  const x = -w * 0.18;
  const y = -h * 0.86;
  roundRectPath(ctx, x - w * 0.17, y - h * 0.1, w * 0.34, h * 0.12, 6);
  fillStroke(ctx, '#ffffff', '#6a7a8a', 2);
  roundRectPath(ctx, x - w * 0.19, y, w * 0.38, h * 0.06, 4);
  fillStroke(ctx, colors.hat, '#0c2340', 2);
  circlePath(ctx, x, y - h * 0.04, h * 0.035);
  fillStroke(ctx, '#ffd23f', '#b57a00', 1.5);
}

function face(ctx, w, h, boss) {
  const hurt = boss.hurt > 0;
  const ex = -w * 0.24;
  const ey = -h * 0.6;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#10213f';
  ctx.lineWidth = 3;
  if (hurt) {
    ctx.beginPath();
    ctx.moveTo(ex - 6, ey - 4);
    ctx.lineTo(ex + 6, ey + 4);
    ctx.moveTo(ex + 6, ey - 4);
    ctx.lineTo(ex - 6, ey + 4);
    ctx.stroke();
  } else {
    circlePath(ctx, ex, ey, 7);
    fillStroke(ctx, '#ffffff', '#10213f', 2);
    circlePath(ctx, ex - 1.5, ey + 1, 3.5);
    ctx.fillStyle = '#10213f';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ex - 9, ey - 11);
    ctx.lineTo(ex + 6, ey - 8);
    ctx.stroke();
  }
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, -w * 0.4, -h * 0.4, 6, 7);
    ctx.fillStyle = '#7a1030';
    ctx.fill();
  } else {
    ctx.arc(-w * 0.36, -h * 0.44, 7, 0.4 * Math.PI, 1.0 * Math.PI);
    ctx.stroke();
  }
}

export function drawAtun(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const h = bounds.h - 8;
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 4);
  ctx.scale(1 / squash, squash);
  tray(ctx, w);
  ctx.translate(0, -10);
  body(ctx, w, h - 14, colors);
  hat(ctx, w, h - 14, colors);
  face(ctx, w, h - 14, boss);
  ctx.restore();
}
