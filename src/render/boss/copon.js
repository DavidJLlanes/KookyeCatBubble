// El Gran Copón: copa gigante con tres bolas, sirope, cereza y cara en la
// bola del medio. Se aplasta al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

function glass(ctx, w, h, colors) {
  ellipsePath(ctx, 0, 0, w * 0.22, w * 0.05);
  fillStroke(ctx, colors.glass, colors.glassEdge, 2);
  ctx.fillStyle = colors.glass;
  ctx.fillRect(-w * 0.04, -h * 0.22, w * 0.08, h * 0.22);
  ctx.beginPath();
  ctx.moveTo(-w * 0.44, -h * 0.52);
  ctx.lineTo(w * 0.44, -h * 0.52);
  ctx.quadraticCurveTo(w * 0.36, -h * 0.2, 0, -h * 0.2);
  ctx.quadraticCurveTo(-w * 0.36, -h * 0.2, -w * 0.44, -h * 0.52);
  fillStroke(ctx, colors.glass, colors.glassEdge, 2.5);
}

function scoops(ctx, w, h, colors) {
  const r = Math.min(w * 0.16, h * 0.17);
  const spots = [[-0.24, -0.58, colors.scoops[0]], [0.24, -0.58, colors.scoops[2]], [0, -0.68, colors.scoops[1]]];
  for (const [x, y, color] of spots) {
    circlePath(ctx, x * w, y * h, r);
    fillStroke(ctx, color, colors.scoopEdge, 2.5);
  }
  ctx.beginPath();
  ctx.moveTo(-w * 0.14, -h * 0.68 - r * 0.8);
  ctx.quadraticCurveTo(0, -h * 0.68 - r * 1.15, w * 0.14, -h * 0.68 - r * 0.8);
  ctx.quadraticCurveTo(w * 0.1, -h * 0.68 - r * 0.3, w * 0.04, -h * 0.68 - r * 0.55);
  ctx.quadraticCurveTo(-w * 0.06, -h * 0.68 - r * 0.25, -w * 0.14, -h * 0.68 - r * 0.8);
  ctx.fillStyle = colors.syrup;
  ctx.fill();
  circlePath(ctx, w * 0.03, -h * 0.68 - r * 1.2, r * 0.32);
  fillStroke(ctx, '#e8203a', '#8c0f22', 2);
}

function face(ctx, w, h, boss) {
  const hurt = boss.hurt > 0;
  const y = -h * 0.66;
  ctx.strokeStyle = '#5a2340';
  ctx.fillStyle = '#5a2340';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * w * 0.06;
    ctx.beginPath();
    if (hurt) {
      ctx.moveTo(x - 4, y - 3);
      ctx.lineTo(x + 4, y + 3);
      ctx.moveTo(x + 4, y - 3);
      ctx.lineTo(x - 4, y + 3);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 4);
      ctx.fill();
    }
  }
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, 0, y + 9, 4, 4);
    ctx.fill();
  } else {
    ctx.arc(0, y + 5, 5, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

export function drawCopon(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const h = bounds.h;
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 12);
  ctx.scale(1 / squash, squash);
  glass(ctx, w, h, colors);
  scoops(ctx, w, h, colors);
  face(ctx, w, h, boss);
  ctx.restore();
}
