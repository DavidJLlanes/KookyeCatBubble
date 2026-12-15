// Osito de gominola naranja, translúcido y con brillo.
import { circlePath, ellipsePath } from '../util/shapes.js';

export function drawGummyBear(ctx, size) {
  ctx.save();
  ctx.scale(1.2, 1.2);
  const s = size;
  const parts = [
    [0, 0.28, 0.42, 0.44], // cuerpo
    [0, -0.32, 0.38, 0.32], // cabeza
    [-0.3, -0.6, 0.14, 0.14], [0.3, -0.6, 0.14, 0.14], // orejas
    [-0.42, 0.12, 0.16, 0.13], [0.42, 0.12, 0.16, 0.13], // brazos
    [-0.24, 0.7, 0.17, 0.13], [0.24, 0.7, 0.17, 0.13], // pies
  ];
  ctx.fillStyle = '#c2500a';
  for (const [x, y, rx, ry] of parts) {
    ellipsePath(ctx, x * s, y * s, rx * s + 0.04 * s, ry * s + 0.04 * s);
    ctx.fill();
  }
  const g = ctx.createRadialGradient(-0.15 * s, -0.2 * s, 0.05 * s, 0, 0.1 * s, 0.9 * s);
  g.addColorStop(0, '#ffc07a');
  g.addColorStop(1, '#ff7a12');
  ctx.fillStyle = g;
  for (const [x, y, rx, ry] of parts) {
    ellipsePath(ctx, x * s, y * s, rx * s, ry * s);
    ctx.fill();
  }
  ctx.fillStyle = '#8a3a05';
  circlePath(ctx, -0.13 * s, -0.36 * s, 0.05 * s);
  ctx.fill();
  circlePath(ctx, 0.13 * s, -0.36 * s, 0.05 * s);
  ctx.fill();
  ellipsePath(ctx, 0, -0.22 * s, 0.07 * s, 0.05 * s);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ellipsePath(ctx, -0.18 * s, -0.48 * s, 0.1 * s, 0.05 * s, -0.4);
  ctx.fill();
  ellipsePath(ctx, -0.18 * s, 0.12 * s, 0.07 * s, 0.14 * s, 0.2);
  ctx.fill();
  ctx.restore();
}
