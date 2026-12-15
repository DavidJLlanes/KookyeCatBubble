// El Taco Loco: taco gigante de pie con relleno, sombrero y bigote.
// Se aplasta y cierra los ojos al recibir daño y abre la boca al servir.
import { ellipsePath, fillStroke, circlePath } from '../util/shapes.js';

function filling(ctx, r, colors) {
  ctx.fillStyle = colors.lettuce;
  for (let x = -0.85; x <= 0.86; x += 0.17) {
    circlePath(ctx, x * r, -r * 0.42 - Math.cos(x * 1.4) * r * 0.08, r * 0.14);
    ctx.fill();
  }
  ctx.fillStyle = colors.meat;
  ellipsePath(ctx, 0, -r * 0.3, r * 0.85, r * 0.16);
  ctx.fill();
  for (const x of [-0.55, 0, 0.55]) {
    circlePath(ctx, x * r, -r * 0.5, r * 0.1);
    fillStroke(ctx, colors.tomato, '#8c0f0a', 1.5);
  }
}

function shell(ctx, r, colors) {
  ctx.beginPath();
  ctx.moveTo(-r, -r * 0.35);
  ctx.quadraticCurveTo(-r, r * 0.75, 0, r * 0.75);
  ctx.quadraticCurveTo(r, r * 0.75, r, -r * 0.35);
  ctx.quadraticCurveTo(0, -r * 0.15, -r, -r * 0.35);
  const g = ctx.createLinearGradient(0, -r * 0.35, 0, r * 0.75);
  g.addColorStop(0, '#fff0a0');
  g.addColorStop(1, colors.shell);
  fillStroke(ctx, g, colors.shellEdge, 3);
  ctx.fillStyle = 'rgba(163, 119, 26, 0.35)';
  for (const [x, y] of [[-0.6, 0.3], [0.5, 0.45], [0.7, 0.05], [-0.3, 0.55]]) {
    circlePath(ctx, x * r, y * r, r * 0.05);
    ctx.fill();
  }
}

function hat(ctx, r, colors) {
  ellipsePath(ctx, 0, -r * 0.72, r * 0.9, r * 0.16);
  fillStroke(ctx, colors.hat, '#7a4a0c', 2);
  ctx.beginPath();
  ctx.moveTo(-r * 0.35, -r * 0.74);
  ctx.quadraticCurveTo(-r * 0.3, -r * 1.2, 0, -r * 1.2);
  ctx.quadraticCurveTo(r * 0.3, -r * 1.2, r * 0.35, -r * 0.74);
  fillStroke(ctx, colors.hat, '#7a4a0c', 2);
  ctx.fillStyle = colors.hatBand;
  ctx.fillRect(-r * 0.34, -r * 0.88, r * 0.68, r * 0.1);
}

function face(ctx, r, boss) {
  const hurt = boss.hurt > 0;
  ctx.fillStyle = '#3a1d0c';
  ctx.strokeStyle = '#3a1d0c';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const x = side * r * 0.32;
    const y = r * 0.08;
    if (hurt) {
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 4);
      ctx.lineTo(x + 5, y + 4);
      ctx.moveTo(x + 5, y - 4);
      ctx.lineTo(x - 5, y + 4);
      ctx.stroke();
    } else {
      circlePath(ctx, x, y, 6);
      fillStroke(ctx, '#ffffff', '#3a1d0c', 2);
      circlePath(ctx, x + side * 1.5, y + 1, 3);
      ctx.fill();
    }
    ellipsePath(ctx, side * r * 0.16, r * 0.3, r * 0.17, r * 0.06, side * 0.35);
    ctx.fill();
  }
  ctx.beginPath();
  if (boss.serving > 0 || hurt) {
    ellipsePath(ctx, 0, r * 0.46, 6, 5);
    ctx.fill();
  } else {
    ctx.arc(0, r * 0.38, 7, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
}

export function drawTacoLoco(ctx, bounds, boss, colors, time) {
  const w = Math.max(bounds.w, 110);
  const r = Math.min(bounds.h * 0.42, w * 0.42);
  const squash = boss.hurt > 0 ? 1 - boss.hurt * 0.12 : 1 + Math.sin(time * 2.4) * 0.015;
  const shake = boss.hurt > 0 ? Math.sin(time * 70) * 3 * boss.hurt : 0;
  ctx.save();
  ctx.translate(bounds.x + shake, bounds.bottom - 8 - r * 0.75);
  ctx.scale(1 / squash, squash);
  ellipsePath(ctx, 0, r * 0.8, r * 0.8, r * 0.1);
  ctx.fillStyle = 'rgba(80, 40, 10, 0.25)';
  ctx.fill();
  filling(ctx, r, colors);
  shell(ctx, r, colors);
  hat(ctx, r, colors);
  face(ctx, r, boss);
  ctx.restore();
}
