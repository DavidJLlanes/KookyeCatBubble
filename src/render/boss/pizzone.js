// Don Pizzone: pizza entera de pie, con gorro de cocinero, bigote y cara.
// Se aplasta y cierra los ojos al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

function pizza(ctx, r, colors) {
  circlePath(ctx, 0, 0, r);
  fillStroke(ctx, colors.crust, colors.crustEdge, 3);
  circlePath(ctx, 0, 0, r * 0.84);
  ctx.fillStyle = colors.sauce;
  ctx.fill();
  ctx.fillStyle = colors.cheese;
  for (const [x, y, rr] of [[-0.45, -0.35, 0.2], [0.42, -0.3, 0.22], [-0.5, 0.35, 0.18], [0.45, 0.4, 0.2], [0, 0.55, 0.16]]) {
    circlePath(ctx, x * r, y * r, rr * r);
    ctx.fill();
  }
  for (const [x, y] of [[-0.62, -0.05], [0.62, 0.05], [-0.2, -0.62], [0.25, 0.65]]) {
    circlePath(ctx, x * r, y * r, r * 0.11);
    fillStroke(ctx, colors.pepperoni, '#6e1008', 1.5);
  }
}

function hat(ctx, r, colors) {
  const y = -r * 0.92;
  ctx.fillStyle = colors.hat;
  ctx.strokeStyle = '#b8c4d0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(-r * 0.34, y - r * 0.08, r * 0.68, r * 0.2);
  ctx.fill();
  ctx.stroke();
  for (const [x, rr] of [[-0.25, 0.22], [0.25, 0.22], [0, 0.28]]) {
    circlePath(ctx, x * r, y - r * 0.22, rr * r);
    fillStroke(ctx, colors.hat, '#b8c4d0', 2);
  }
}

function face(ctx, r, boss) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = '#3a1d0c';
  ctx.strokeStyle = '#3a1d0c';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * r * 0.26;
    const y = -r * 0.15;
    ctx.beginPath();
    if (hurt) {
      ctx.moveTo(x - 5, y);
      ctx.lineTo(x + 5, y);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 5.5);
      fillStroke(ctx, '#ffffff', '#3a1d0c', 2);
      circlePath(ctx, x, y + 1, 2.8);
      ctx.fill();
    }
  }
  // Bigote
  for (const side of [-1, 1]) {
    ellipsePath(ctx, side * r * 0.14, r * 0.14, r * 0.16, r * 0.07, side * 0.3);
    ctx.fillStyle = '#3a1d0c';
    ctx.fill();
  }
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, 0, r * 0.32, 5, 5);
    ctx.fill();
  } else {
    ctx.arc(0, r * 0.24, 6, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

export function drawPizzone(ctx, bounds, boss, colors, time) {
  const r = Math.min(bounds.w * 0.42, bounds.h * 0.36);
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 8 - r);
  ctx.scale(1 / squash, squash);
  ellipsePath(ctx, 0, r + 4, r * 0.8, r * 0.12);
  ctx.fillStyle = 'rgba(60, 30, 10, 0.25)';
  ctx.fill();
  pizza(ctx, r, colors);
  hat(ctx, r, colors);
  face(ctx, r, boss);
  ctx.restore();
}
