// Macaron: dos tapas azules con su «pie» rugoso y crema en medio.
import { roundRectPath, fillStroke } from '../util/shapes.js';

function shell(ctx, s, y, flip) {
  ctx.beginPath();
  ctx.moveTo(-0.82 * s, y);
  ctx.bezierCurveTo(-0.85 * s, y - flip * 0.55 * s, 0.85 * s, y - flip * 0.55 * s, 0.82 * s, y);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, y - flip * 0.45 * s, 0, y);
  g.addColorStop(0, '#8fd0ff');
  g.addColorStop(1, '#2f7fe0');
  fillStroke(ctx, g, '#164d9c', s * 0.07);
  roundRectPath(ctx, -0.84 * s, flip > 0 ? y - 0.02 * s : y - 0.1 * s, 1.68 * s, 0.12 * s, 0.05 * s);
  fillStroke(ctx, '#5ea8f0', '#164d9c', s * 0.05);
}

export function drawMacaron(ctx, s) {
  shell(ctx, s, 0.36 * s, -1);
  roundRectPath(ctx, -0.74 * s, -0.12 * s, 1.48 * s, 0.32 * s, 0.14 * s);
  fillStroke(ctx, '#fff7e8', '#d8bfa0', s * 0.05);
  shell(ctx, s, -0.12 * s, 1);
  ctx.beginPath();
  ctx.ellipse(-0.3 * s, -0.4 * s, 0.22 * s, 0.07 * s, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fill();
}
