// Cecina de León: lonchas finas en abanico, granate con veta clara.
import { fillStroke } from '../util/shapes.js';

function slice(ctx, s, rot) {
  ctx.save();
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, 0.55 * s);
  ctx.quadraticCurveTo(-0.38 * s, -0.2 * s, -0.12 * s, -0.85 * s);
  ctx.quadraticCurveTo(0.1 * s, -0.95 * s, 0.22 * s, -0.8 * s);
  ctx.quadraticCurveTo(0.35 * s, -0.2 * s, 0, 0.55 * s);
  const g = ctx.createLinearGradient(-0.3 * s, 0, 0.3 * s, 0);
  g.addColorStop(0, '#c2405a');
  g.addColorStop(1, '#7a1a38');
  fillStroke(ctx, g, '#4a0a20', 0.05 * s);
  ctx.strokeStyle = 'rgba(255, 220, 230, 0.8)';
  ctx.lineWidth = 0.05 * s;
  ctx.beginPath();
  ctx.moveTo(-0.1 * s, -0.75 * s);
  ctx.quadraticCurveTo(0.15 * s, -0.75 * s, 0.18 * s, -0.6 * s);
  ctx.stroke();
  ctx.restore();
}

export function drawCecina(ctx, s) {
  ctx.save();
  ctx.translate(0, 0.25 * s);
  slice(ctx, s, -0.75);
  slice(ctx, s, 0.75);
  slice(ctx, s, 0);
  ctx.restore();
}
