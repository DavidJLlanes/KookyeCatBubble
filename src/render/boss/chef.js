// El Chef Supremo (jefe final): campana de plata con cara, gorro de chef y
// bigote. Se levanta la tapa al servir y se abolla un instante al recibir daño.
import { ellipsePath, circlePath, fillStroke } from '../util/shapes.js';

function hat(ctx, r, colors) {
  ctx.fillStyle = colors.hat;
  ctx.strokeStyle = colors.hatEdge;
  ctx.lineWidth = 2;
  for (const [x, y, k] of [[-0.3, -1.18, 0.26], [0.3, -1.18, 0.26], [0, -1.3, 0.3]]) {
    circlePath(ctx, x * r, y * r, k * r);
    ctx.fill();
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.rect(-0.42 * r, -1.1 * r, 0.84 * r, 0.26 * r);
  ctx.fill();
  ctx.stroke();
}

function dome(ctx, r, colors) {
  ctx.beginPath();
  ctx.moveTo(-r, 0);
  ctx.quadraticCurveTo(-r, -0.95 * r, 0, -0.95 * r);
  ctx.quadraticCurveTo(r, -0.95 * r, r, 0);
  ctx.closePath();
  const g = ctx.createLinearGradient(-r, 0, r, 0);
  g.addColorStop(0, colors.silverDark);
  g.addColorStop(0.35, colors.silver);
  g.addColorStop(1, colors.silverDark);
  fillStroke(ctx, g, colors.edge, 3);
  ellipsePath(ctx, -0.45 * r, -0.5 * r, 0.1 * r, 0.3 * r, 0.5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fill();
  ellipsePath(ctx, 0, 0, r * 1.12, 0.14 * r);
  fillStroke(ctx, colors.gold, colors.goldEdge, 3);
}

function face(ctx, r, boss, colors) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = colors.face;
  ctx.strokeStyle = colors.face;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * 0.3 * r;
    const y = -0.48 * r;
    if (hurt) {
      ctx.beginPath();
      ctx.arc(x, y + 3, 5, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 6);
      fillStroke(ctx, '#ffffff', colors.face, 2);
      ctx.fillStyle = colors.face;
      circlePath(ctx, x, y + 1, 3);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(0, -0.24 * r);
    ctx.quadraticCurveTo(side * 0.25 * r, -0.36 * r, side * 0.4 * r, -0.2 * r);
    ctx.quadraticCurveTo(side * 0.2 * r, -0.2 * r, 0, -0.18 * r);
    ctx.fill();
  }
  ctx.beginPath();
  if (boss.serving > 0 || hurt) ellipsePath(ctx, 0, -0.08 * r, 5, 4);
  else ctx.arc(0, -0.16 * r, 6, 0.2 * Math.PI, 0.8 * Math.PI);
  if (boss.serving > 0 || hurt) ctx.fill();
  else ctx.stroke();
}

export function drawChef(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const r = Math.min((bounds.h - 14) / 1.75, w * 0.42);
  const lift = boss.serving > 0 ? 6 : Math.max(0, Math.sin(time * 1.6)) * 2;
  const dent = boss.hurt > 0 ? 1 - boss.hurt * 0.1 : 1;
  ctx.save();
  ctx.translate(bounds.x, bounds.bottom - 8 - r * 0.15);
  ellipsePath(ctx, 0, r * 0.1, r * 1.2, r * 0.12);
  ctx.fillStyle = 'rgba(60, 30, 10, 0.25)';
  ctx.fill();
  ellipsePath(ctx, 0, r * 0.06, r * 1.25, r * 0.16);
  fillStroke(ctx, colors.gold, colors.goldEdge, 3);
  ctx.translate(0, -lift);
  ctx.scale(1 / dent, dent);
  dome(ctx, r, colors);
  hat(ctx, r, colors);
  face(ctx, r, boss, colors);
  ctx.restore();
}
