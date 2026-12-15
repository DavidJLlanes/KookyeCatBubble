// El Osito Gigante: osito de gominola rojo y translúcido con pajarita.
// Tiembla como gelatina al recibir daño y abre la boca al servir.
import { ellipsePath, circlePath } from '../util/shapes.js';

const PARTS = [
  [0, 0.3, 0.62, 0.6], // cuerpo
  [0, -0.5, 0.55, 0.45], // cabeza
  [-0.42, -0.9, 0.18, 0.17], [0.42, -0.9, 0.18, 0.17], // orejas
  [-0.66, 0.1, 0.2, 0.17], [0.66, 0.1, 0.2, 0.17], // brazos
  [-0.36, 0.86, 0.24, 0.15], [0.36, 0.86, 0.24, 0.15], // pies
];

function body(ctx, r, colors) {
  ctx.fillStyle = colors.edge;
  for (const [x, y, rx, ry] of PARTS) {
    ellipsePath(ctx, x * r, y * r, rx * r + 3, ry * r + 3);
    ctx.fill();
  }
  const g = ctx.createRadialGradient(-0.2 * r, -0.4 * r, 0.05 * r, 0, 0, 1.1 * r);
  g.addColorStop(0, colors.light);
  g.addColorStop(1, colors.gummy);
  ctx.fillStyle = g;
  for (const [x, y, rx, ry] of PARTS) {
    ellipsePath(ctx, x * r, y * r, rx * r, ry * r);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ellipsePath(ctx, -0.25 * r, -0.72 * r, 0.16 * r, 0.07 * r, -0.4);
  ctx.fill();
  ellipsePath(ctx, -0.3 * r, 0.25 * r, 0.09 * r, 0.22 * r, 0.2);
  ctx.fill();
}

function bowTie(ctx, r, colors) {
  ctx.fillStyle = colors.bow;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -0.08 * r);
    ctx.lineTo(side * 0.28 * r, -0.2 * r);
    ctx.lineTo(side * 0.28 * r, 0.04 * r);
    ctx.closePath();
    ctx.fill();
  }
  circlePath(ctx, 0, -0.08 * r, 0.07 * r);
  ctx.fill();
}

function face(ctx, r, boss, colors) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = colors.face;
  ctx.strokeStyle = colors.face;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * 0.2 * r;
    const y = -0.55 * r;
    if (hurt) {
      ctx.beginPath();
      ctx.moveTo(x - 4, y);
      ctx.lineTo(x + 4, y);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 4.5);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(side * 0.3 * r, -0.72 * r);
    ctx.lineTo(side * 0.1 * r, -0.66 * r);
    ctx.stroke();
  }
  ellipsePath(ctx, 0, -0.42 * r, 0.09 * r, 0.06 * r);
  ctx.fill();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, 0, -0.28 * r, 5, 4);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(0, -0.36 * r, 6, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

export function drawOsito(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const r = Math.min((bounds.h - 16) / 2.12, w * 0.36);
  const wobble = boss.hurt > 0 ? Math.sin(time * 40) * 0.08 * boss.hurt : Math.sin(time * 2.2) * 0.02;
  ctx.save();
  ctx.translate(bounds.x, bounds.bottom - 6 - r * 1.0);
  ctx.scale(1 + wobble, 1 - wobble);
  ctx.globalAlpha = 0.25;
  ellipsePath(ctx, 0, r * 1.0, r * 0.7, r * 0.08);
  ctx.fillStyle = '#5a1020';
  ctx.fill();
  ctx.globalAlpha = 1;
  body(ctx, r, colors);
  bowTie(ctx, r, colors);
  face(ctx, r, boss, colors);
  ctx.restore();
}
