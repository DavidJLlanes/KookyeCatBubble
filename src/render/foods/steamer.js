// Vaporera de bambú con tapa trenzada y tres baos asomando.
import { ellipsePath, fillStroke, roundRectPath } from '../util/shapes.js';

export function drawSteamer(ctx, s) {
  for (const x of [-0.42, 0, 0.42]) {
    ellipsePath(ctx, x * s, -0.32 * s, 0.26 * s, 0.22 * s);
    fillStroke(ctx, '#fffaf0', '#c9b090', 0.05 * s);
  }
  ctx.fillStyle = '#e8607a';
  ellipsePath(ctx, 0, -0.42 * s, 0.05 * s, 0.05 * s);
  ctx.fill();
  roundRectPath(ctx, -0.85 * s, -0.2 * s, 1.7 * s, 0.9 * s, 0.18 * s);
  const g = ctx.createLinearGradient(0, -0.2 * s, 0, 0.7 * s);
  g.addColorStop(0, '#d9e88a');
  g.addColorStop(1, '#7fa33a');
  fillStroke(ctx, g, '#3f5a14', 0.07 * s);
  ctx.strokeStyle = 'rgba(63, 90, 20, 0.6)';
  ctx.lineWidth = 0.04 * s;
  for (const y of [0.05, 0.25, 0.45]) {
    ctx.beginPath();
    ctx.moveTo(-0.8 * s, y * s);
    ctx.lineTo(0.8 * s, y * s);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillRect(-0.7 * s, -0.1 * s, 0.5 * s, 0.07 * s);
}
