// El Gran Bao: bollo al vapor gigante con pliegues en lo alto, bigotes de
// dragón y vapor, dentro de su vaporera de bambú. Se aplasta y cierra los
// ojos al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath, roundRectPath } from '../util/shapes.js';

function steamer(ctx, w, colors) {
  roundRectPath(ctx, -w * 0.46, -w * 0.16, w * 0.92, w * 0.18, 8);
  fillStroke(ctx, colors.steamer, colors.steamerEdge, 2.5);
  ctx.strokeStyle = 'rgba(90, 122, 26, 0.6)';
  ctx.lineWidth = 1.5;
  for (const y of [-0.11, -0.05]) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.44, y * w);
    ctx.lineTo(w * 0.44, y * w);
    ctx.stroke();
  }
}

function bun(ctx, r, colors) {
  ctx.beginPath();
  ctx.moveTo(-r * 1.1, r * 0.5);
  ctx.bezierCurveTo(-r * 1.2, -r * 0.6, -r * 0.4, -r * 1.05, 0, -r * 1.05);
  ctx.bezierCurveTo(r * 0.4, -r * 1.05, r * 1.2, -r * 0.6, r * 1.1, r * 0.5);
  ctx.closePath();
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.5, r * 0.1, 0, 0, r * 1.2);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(1, '#f2e6cc');
  fillStroke(ctx, g, colors.fold, 3);
  ctx.strokeStyle = colors.fold;
  ctx.lineWidth = 2;
  for (const a of [-0.5, -0.25, 0, 0.25, 0.5]) {
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.02);
    ctx.quadraticCurveTo(a * r * 0.6, -r * 0.85, a * r * 0.9, -r * 0.6);
    ctx.stroke();
  }
}

function face(ctx, r, boss, colors) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = '#3a1d0c';
  ctx.strokeStyle = '#3a1d0c';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * r * 0.38;
    const y = -r * 0.05;
    ctx.beginPath();
    if (hurt) {
      ctx.moveTo(x - 6, y);
      ctx.quadraticCurveTo(x, y - 5, x + 6, y);
      ctx.stroke();
    } else {
      ellipsePath(ctx, x, y, 4.5, 6);
      ctx.fill();
      circlePath(ctx, x + 1.5, y - 2, 1.6);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.fillStyle = '#3a1d0c';
    }
    // Bigote de dragón
    ctx.strokeStyle = colors.whisker;
    ctx.beginPath();
    ctx.moveTo(side * r * 0.15, r * 0.22);
    ctx.quadraticCurveTo(side * r * 0.6, r * 0.1, side * r * 0.75 + Math.sin(boss.hp) * 2, r * 0.42);
    ctx.stroke();
    ctx.strokeStyle = '#3a1d0c';
  }
  ctx.fillStyle = 'rgba(255, 130, 150, 0.45)';
  for (const side of [-1, 1]) {
    ellipsePath(ctx, side * r * 0.6, r * 0.12, 7, 4);
    ctx.fill();
  }
  ctx.fillStyle = '#3a1d0c';
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, 0, r * 0.3, 6, 6);
    ctx.fill();
  } else {
    ctx.arc(0, r * 0.18, 7, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

function steam(ctx, r, time) {
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const x of [-0.7, 0.7]) {
    const t = time * 2 + x;
    ctx.beginPath();
    ctx.moveTo(x * r, -r * 0.7);
    ctx.quadraticCurveTo(x * r + Math.sin(t) * 6, -r * 0.95, x * r, -r * 1.15);
    ctx.stroke();
  }
}

export function drawBao(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const r = Math.min(bounds.h * 0.32, w * 0.3);
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 10);
  ctx.scale(1 / squash, squash);
  steamer(ctx, w, colors);
  ctx.translate(0, -w * 0.08 - r * 0.5);
  steam(ctx, r, time);
  bun(ctx, r, colors);
  face(ctx, r, boss, colors);
  ctx.restore();
}
