// Cruasán: media luna de cinco gajos dorados.
import { ellipsePath, fillStroke } from '../util/shapes.js';

const LOBES = [
  [-0.8, 0.36, 0.22, 0.3, -1],
  [0.8, 0.36, 0.22, 0.3, 1],
  [-0.48, 0, 0.3, 0.4, -0.55],
  [0.48, 0, 0.3, 0.4, 0.55],
  [0, -0.14, 0.36, 0.48, 0],
];

export function drawCroissant(ctx, s) {
  for (const [x, y, rx, ry, rot] of LOBES) {
    ellipsePath(ctx, x * s, y * s, rx * s, ry * s, rot);
    const g = ctx.createLinearGradient(0, (y - ry) * s, 0, (y + ry) * s);
    g.addColorStop(0, '#ffcf6b');
    g.addColorStop(1, '#d9781f');
    fillStroke(ctx, g, '#8a4310', s * 0.07);
    ctx.strokeStyle = 'rgba(255, 240, 190, 0.7)';
    ctx.lineWidth = s * 0.05;
    ctx.beginPath();
    ctx.ellipse(x * s, (y - ry * 0.25) * s, rx * 0.55 * s, ry * 0.4 * s, rot, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
}
