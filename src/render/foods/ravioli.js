// Ravioli: cuadradito de pasta con borde dentado y relleno abultado.
import { roundRectPath, fillStroke } from '../util/shapes.js';

export function drawRavioli(ctx, s) {
  ctx.save();
  ctx.rotate(0.2);
  ctx.beginPath();
  const n = 6;
  const half = 0.72 * s;
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < n; i++) {
      const t = (i / n) * 2 - 1;
      const t2 = ((i + 0.5) / n) * 2 - 1;
      const pts = [[t * half, -half], [t2 * half, -half - 0.08 * s]];
      for (const [x, y] of pts) {
        const [rx, ry] = [[x, y], [-y, x], [-x, -y], [y, -x]][side];
        ctx.lineTo(rx, ry);
      }
    }
  }
  ctx.closePath();
  fillStroke(ctx, '#ffd86b', '#a3771a', 0.06 * s);
  roundRectPath(ctx, -0.42 * s, -0.42 * s, 0.84 * s, 0.84 * s, 0.3 * s);
  const g = ctx.createRadialGradient(-0.15 * s, -0.15 * s, 0.05 * s, 0, 0, 0.5 * s);
  g.addColorStop(0, '#fff4c2');
  g.addColorStop(1, '#f2c23a');
  fillStroke(ctx, g, '#c8961f', 0.05 * s);
  ctx.restore();
}
