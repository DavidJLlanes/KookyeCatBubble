// Calzone: media luna de masa tostada con borde pellizcado y tomate asomando.
import { fillStroke, circlePath } from '../util/shapes.js';

export function drawCalzone(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-0.9 * s, 0.35 * s);
  ctx.quadraticCurveTo(-0.85 * s, -0.75 * s, 0, -0.75 * s);
  ctx.quadraticCurveTo(0.85 * s, -0.75 * s, 0.9 * s, 0.35 * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -0.75 * s, 0, 0.35 * s);
  g.addColorStop(0, '#ffc46b');
  g.addColorStop(1, '#d9781f');
  fillStroke(ctx, g, '#8a4310', 0.07 * s);
  ctx.fillStyle = '#e8402a';
  ctx.fillRect(-0.4 * s, 0.33 * s, 0.25 * s, 0.1 * s);
  ctx.fillStyle = '#f2a54a';
  for (let x = -0.8; x <= 0.81; x += 0.2) {
    circlePath(ctx, x * s, 0.38 * s, 0.11 * s);
    fillStroke(ctx, '#f2a54a', '#8a4310', 0.04 * s);
  }
  ctx.fillStyle = '#5a2c0c';
  for (const [x, y] of [[-0.3, -0.35], [0.25, -0.4], [0, -0.1]]) {
    circlePath(ctx, x * s, y * s, 0.05 * s);
    ctx.fill();
  }
}
