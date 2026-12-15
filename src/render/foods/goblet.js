// Copa de mosto morado con pie dorado.
import { ellipsePath, fillStroke } from '../util/shapes.js';

export function drawGoblet(ctx, s) {
  ellipsePath(ctx, 0, 0.78 * s, 0.38 * s, 0.1 * s);
  fillStroke(ctx, '#ffd23f', '#a3771a', 0.05 * s);
  ctx.fillStyle = '#ffd23f';
  ctx.strokeStyle = '#a3771a';
  ctx.lineWidth = 0.04 * s;
  ctx.beginPath();
  ctx.rect(-0.06 * s, 0.2 * s, 0.12 * s, 0.56 * s);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-0.55 * s, -0.75 * s);
  ctx.quadraticCurveTo(-0.6 * s, 0.25 * s, 0, 0.25 * s);
  ctx.quadraticCurveTo(0.6 * s, 0.25 * s, 0.55 * s, -0.75 * s);
  ctx.closePath();
  ctx.fillStyle = 'rgba(240, 240, 255, 0.7)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-0.53 * s, -0.4 * s);
  ctx.quadraticCurveTo(-0.55 * s, 0.2 * s, 0, 0.2 * s);
  ctx.quadraticCurveTo(0.55 * s, 0.2 * s, 0.53 * s, -0.4 * s);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -0.4 * s, 0, 0.2 * s);
  g.addColorStop(0, '#b04ae8');
  g.addColorStop(1, '#5a0a9a');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-0.55 * s, -0.75 * s);
  ctx.quadraticCurveTo(-0.6 * s, 0.25 * s, 0, 0.25 * s);
  ctx.quadraticCurveTo(0.6 * s, 0.25 * s, 0.55 * s, -0.75 * s);
  ctx.strokeStyle = '#6a5a8a';
  ctx.lineWidth = 0.05 * s;
  ctx.stroke();
  ellipsePath(ctx, -0.3 * s, -0.4 * s, 0.06 * s, 0.22 * s, 0.1);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.fill();
}
