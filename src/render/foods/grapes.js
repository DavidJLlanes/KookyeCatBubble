import { circlePath, ellipsePath, fillStroke } from '../util/shapes.js';

const BERRIES = [[-0.38, -0.25], [0, -0.3], [0.38, -0.25], [-0.2, 0.1], [0.2, 0.1], [0, 0.45]];

export function drawGrapes(ctx, s) {
  ctx.strokeStyle = '#6b4a22';
  ctx.lineWidth = s * 0.09;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.5);
  ctx.quadraticCurveTo(s * 0.05, -s * 0.75, s * 0.15, -s * 0.85);
  ctx.stroke();
  ellipsePath(ctx, s * 0.32, -s * 0.72, s * 0.2, s * 0.1, -0.5);
  fillStroke(ctx, '#4fae3b', '#2f7a22', s * 0.04);
  for (const [x, y] of BERRIES) {
    const g = ctx.createRadialGradient((x - 0.08) * s, (y - 0.08) * s, s * 0.02, x * s, y * s, s * 0.27);
    g.addColorStop(0, '#b583ff');
    g.addColorStop(1, '#5a24a8');
    circlePath(ctx, x * s, y * s, s * 0.26);
    fillStroke(ctx, g, '#431a80', s * 0.04);
  }
}
