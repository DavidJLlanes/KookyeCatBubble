// El Botillo Bravo: botillo del Bierzo redondo, con boina, en su cazuela de
// barro. Se aplasta y cierra los ojos al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

function pot(ctx, w, colors) {
  ctx.beginPath();
  ctx.moveTo(-w * 0.44, -w * 0.14);
  ctx.lineTo(w * 0.44, -w * 0.14);
  ctx.quadraticCurveTo(w * 0.42, 0, w * 0.3, 0.02 * w);
  ctx.lineTo(-w * 0.3, 0.02 * w);
  ctx.quadraticCurveTo(-w * 0.42, 0, -w * 0.44, -w * 0.14);
  fillStroke(ctx, colors.pot, colors.potEdge, 2.5);
  ellipsePath(ctx, 0, -w * 0.14, w * 0.46, w * 0.05);
  fillStroke(ctx, '#e08a4a', colors.potEdge, 2.5);
}

function sausage(ctx, r, colors) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 1.1, -r, r * 1.15, r * 0.9, 0, r * 0.9);
  ctx.bezierCurveTo(-r * 1.15, r * 0.9, -r * 1.1, -r, 0, -r);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r * 1.1);
  g.addColorStop(0, '#e86a4a');
  g.addColorStop(1, colors.skin);
  fillStroke(ctx, g, colors.skinDark, 3);
  ctx.strokeStyle = colors.twine;
  ctx.lineWidth = 2;
  for (const y of [-0.45, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(0, y * r, r * 0.95, r * 0.12, 0, 0, Math.PI);
    ctx.stroke();
  }
  ellipsePath(ctx, -r * 0.4, -r * 0.55, r * 0.22, r * 0.09, -0.5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.fill();
}

function beret(ctx, r, colors) {
  ellipsePath(ctx, r * 0.1, -r * 0.95, r * 0.6, r * 0.2, -0.15);
  fillStroke(ctx, colors.beret, '#0c0c14', 2);
  ctx.fillStyle = colors.beret;
  ctx.fillRect(r * 0.05, -r * 1.25, r * 0.08, r * 0.15);
}

function face(ctx, r, boss) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = '#2a0a05';
  ctx.strokeStyle = '#2a0a05';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * r * 0.3;
    const y = -r * 0.15;
    if (hurt) {
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 2);
      ctx.lineTo(x + 5, y + 2);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 6);
      fillStroke(ctx, '#ffffff', '#2a0a05', 2);
      circlePath(ctx, x, y + 1, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - side * 8, y - 10);
      ctx.lineTo(x + side * 6, y - 7);
      ctx.stroke();
    }
  }
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, 0, r * 0.25, 6, 6);
    ctx.fill();
  } else {
    ctx.arc(0, r * 0.15, 8, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

export function drawBotillo(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const r = Math.min(bounds.h * 0.34, w * 0.34);
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 10);
  ctx.scale(1 / squash, squash);
  ctx.save();
  ctx.translate(0, -w * 0.12 - r * 0.75);
  sausage(ctx, r, colors);
  beret(ctx, r, colors);
  face(ctx, r, boss);
  ctx.restore();
  pot(ctx, w, colors);
  ctx.restore();
}
