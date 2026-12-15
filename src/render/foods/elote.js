// Elote: mazorca de maíz con granos y hojas verdes abiertas.
import { fillStroke, ellipsePath } from '../util/shapes.js';

export function drawElote(ctx, s) {
  ctx.save();
  ctx.rotate(0.5);
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, 0.9 * s);
    ctx.quadraticCurveTo(side * 0.6 * s, 0.4 * s, side * 0.45 * s, -0.2 * s);
    ctx.quadraticCurveTo(side * 0.2 * s, 0.3 * s, 0, 0.55 * s);
    fillStroke(ctx, '#6fbf3a', '#2f6a14', 0.05 * s);
  }
  ellipsePath(ctx, 0, -0.1 * s, 0.32 * s, 0.82 * s);
  fillStroke(ctx, '#ffd23f', '#a3771a', 0.06 * s);
  ctx.fillStyle = '#ffe680';
  for (let y = -0.75; y < 0.55; y += 0.17) {
    for (const x of [-0.14, 0.02, 0.17]) {
      const w = 0.32 * Math.sqrt(Math.max(0, 1 - ((y + 0.1) / 0.82) ** 2));
      if (Math.abs(x) > w - 0.04) continue;
      ellipsePath(ctx, x * s, y * s, 0.055 * s, 0.065 * s);
      ctx.fill();
    }
  }
  ctx.restore();
}
