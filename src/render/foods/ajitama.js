// Huevo marinado (ajitama): medio huevo tostado con yema melosa.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawAjitama(ctx, s) {
  ctx.save();
  ctx.rotate(-0.3);
  ellipsePath(ctx, 0, 0, 0.66 * s, 0.86 * s);
  fillStroke(ctx, '#e8b878', '#8a5320', 0.07 * s);
  ellipsePath(ctx, 0, 0.02 * s, 0.54 * s, 0.74 * s);
  ctx.fillStyle = '#fffaf0';
  ctx.fill();
  ellipsePath(ctx, 0, 0.1 * s, 0.34 * s, 0.38 * s);
  const g = ctx.createRadialGradient(-0.08 * s, 0, 0.02 * s, 0, 0.1 * s, 0.38 * s);
  g.addColorStop(0, '#ffb81a');
  g.addColorStop(1, '#ff8a00');
  fillStroke(ctx, g, '#c25a00', 0.04 * s);
  ellipsePath(ctx, -0.1 * s, 0.02 * s, 0.08 * s, 0.05 * s);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fill();
  ctx.restore();
}
