// La Reina Tarta: tarta de tres pisos con nata rosa, fresas, corona y cara.
// Se aplasta y cierra los ojos al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath, roundRectPath } from '../util/shapes.js';

function plate(ctx, w) {
  ellipsePath(ctx, 0, 3, w * 0.46, w * 0.07);
  ctx.fillStyle = 'rgba(90, 30, 60, 0.25)';
  ctx.fill();
  ellipsePath(ctx, 0, 0, w * 0.45, w * 0.065);
  fillStroke(ctx, '#ffffff', '#e0b3c8', 2.5);
}

function tier(ctx, width, y, h, colors) {
  roundRectPath(ctx, -width / 2, y - h, width, h, 6);
  const g = ctx.createLinearGradient(0, y - h, 0, y);
  g.addColorStop(0, '#fff3e0');
  g.addColorStop(1, colors.cake);
  fillStroke(ctx, g, colors.edge, 2.5);
  // Nata que gotea por el borde de arriba.
  ctx.beginPath();
  ctx.moveTo(-width / 2, y - h + 4);
  const drips = 6;
  for (let i = 0; i <= drips; i++) {
    const x = -width / 2 + (width * i) / drips;
    const len = i % 2 ? h * 0.45 : h * 0.25;
    ctx.quadraticCurveTo(x - width / drips / 2, y - h + len, x, y - h + 4);
  }
  ctx.lineTo(width / 2, y - h - 3);
  ctx.lineTo(-width / 2, y - h - 3);
  ctx.closePath();
  fillStroke(ctx, colors.cream, colors.creamEdge, 2);
}

function berry(ctx, x, y, colors) {
  circlePath(ctx, x, y, 5.5);
  fillStroke(ctx, colors.berry, '#9c1426', 1.5);
  circlePath(ctx, x - 1.6, y - 1.8, 1.5);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fill();
}

function crown(ctx, y, colors) {
  ctx.beginPath();
  ctx.moveTo(-14, y);
  ctx.lineTo(-16, y - 14);
  ctx.lineTo(-7, y - 7);
  ctx.lineTo(0, y - 18);
  ctx.lineTo(7, y - 7);
  ctx.lineTo(16, y - 14);
  ctx.lineTo(14, y);
  ctx.closePath();
  fillStroke(ctx, colors.crown, '#b57a00', 2);
  circlePath(ctx, 0, y - 6, 2.6);
  ctx.fillStyle = colors.berry;
  ctx.fill();
}

function face(ctx, w, y, boss) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = '#5a2340';
  ctx.strokeStyle = '#5a2340';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * w * 0.13;
    ctx.beginPath();
    if (hurt) {
      ctx.moveTo(x - 5, y - 2);
      ctx.quadraticCurveTo(x, y + 3, x + 5, y - 2);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 5);
      ctx.fill();
      circlePath(ctx, x + 1.6, y - 1.8, 1.7);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.fillStyle = '#5a2340';
      // Pestañas de reina
      ctx.beginPath();
      ctx.moveTo(x + side * 4, y - 4);
      ctx.lineTo(x + side * 8, y - 8);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255, 110, 150, 0.45)';
  for (const side of [-1, 1]) {
    ellipsePath(ctx, side * w * 0.22, y + 7, 6, 3.5);
    ctx.fill();
  }
  ctx.fillStyle = '#5a2340';
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ctx.ellipse(0, y + 11, 5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.arc(0, y + 6, 6, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

export function drawReina(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  const h = (bounds.h - 34) / 3;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 10);
  ctx.scale(1 / squash, squash);
  plate(ctx, w);
  tier(ctx, w * 0.86, -4, h, colors);
  tier(ctx, w * 0.66, -4 - h, h, colors);
  tier(ctx, w * 0.46, -4 - h * 2, h, colors);
  for (const x of [-0.3, -0.1, 0.1, 0.3]) berry(ctx, x * w, -4 - h + 2, colors);
  for (const x of [-0.14, 0.14]) berry(ctx, x * w, -4 - h * 2 + 2, colors);
  crown(ctx, -4 - h * 3 - 2, colors);
  face(ctx, w, -4 - h * 0.5, boss);
  ctx.restore();
}
