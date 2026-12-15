// El Gran Tortitón: torre de tortitas sobre un plato, con sirope,
// mantequilla y cara. Se encoge y aprieta los ojos al recibir daño y abre
// la boca al servir comida.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

function plate(ctx, w, y) {
  ellipsePath(ctx, 0, y + 4, w * 0.5, w * 0.1);
  ctx.fillStyle = 'rgba(60, 30, 10, 0.25)';
  ctx.fill();
  ellipsePath(ctx, 0, y, w * 0.49, w * 0.095);
  fillStroke(ctx, '#ffffff', '#d9b38c', 2.5);
  ellipsePath(ctx, 0, y - 1, w * 0.35, w * 0.06);
  ctx.strokeStyle = 'rgba(200, 150, 110, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function pancake(ctx, w, y, colors) {
  const h = w * 0.13;
  ctx.beginPath();
  ctx.ellipse(0, y, w * 0.4, h, 0, 0, Math.PI * 2);
  const g = ctx.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, '#ffd98f');
  g.addColorStop(0.5, colors.cake);
  g.addColorStop(1, colors.edge);
  fillStroke(ctx, g, colors.edge, 2.5);
}

function syrup(ctx, w, y, colors) {
  ctx.beginPath();
  ctx.ellipse(0, y, w * 0.35, w * 0.08, 0, Math.PI, 0);
  for (const [dx, len] of [[0.3, 0.5], [0.12, 0.9], [-0.14, 0.6], [-0.33, 0.4]]) {
    ctx.lineTo(dx * w, y + len * w * 0.25);
    ctx.arc(dx * w - w * 0.03, y + len * w * 0.25, w * 0.03, 0, Math.PI);
  }
  ctx.closePath();
  ctx.fillStyle = colors.syrup;
  ctx.fill();
}

function face(ctx, w, y, boss) {
  const hurt = boss.hurt > 0;
  const eyeY = y - w * 0.02;
  ctx.fillStyle = '#3a1d0c';
  ctx.strokeStyle = '#3a1d0c';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * w * 0.15;
    ctx.beginPath();
    if (hurt) {
      ctx.moveTo(x + side * 6, eyeY - 4);
      ctx.lineTo(x - side * 6, eyeY);
      ctx.lineTo(x + side * 6, eyeY + 4);
      ctx.stroke();
    } else {
      circlePath(ctx, x, eyeY, 5.5);
      ctx.fill();
      circlePath(ctx, x + 1.8, eyeY - 2, 1.8);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.fillStyle = '#3a1d0c';
      ctx.beginPath();
      ctx.moveTo(x - side * 9, eyeY - 11);
      ctx.lineTo(x + side * 4, eyeY - 7);
      ctx.stroke();
    }
  }
  const mouthOpen = boss.serving > 0 || hurt;
  ctx.beginPath();
  if (mouthOpen) ctx.ellipse(0, y + w * 0.08, w * 0.06, w * 0.05, 0, 0, Math.PI * 2);
  else ctx.arc(0, y + w * 0.04, w * 0.07, 0.2 * Math.PI, 0.8 * Math.PI);
  if (mouthOpen) ctx.fill();
  else ctx.stroke();
}

export function drawTortiton(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 6);
  ctx.scale(1 / squash, squash);
  plate(ctx, w, 0);
  const layers = 4;
  const step = (bounds.h - 10) / layers;
  for (let i = 0; i < layers; i++) pancake(ctx, w * (0.98 - i * 0.03), -10 - i * step, colors);
  const top = -10 - (layers - 1) * step;
  syrup(ctx, w, top - 2, colors);
  ctx.beginPath();
  ctx.roundRect?.(-w * 0.08, top - w * 0.13, w * 0.16, w * 0.09, 4);
  ctx.fillStyle = colors.butter;
  ctx.fill();
  face(ctx, w, -10 - step * 1.3, boss);
  ctx.restore();
}
