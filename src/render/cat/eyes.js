// Ojos grandes color ámbar. Siguen la puntería, parpadean y cambian con el humor.
import { EYE, outlineWidth } from './geometry.js';
import { shade } from '../util/color.js';

function happyEye(ctx, s, x, y, r, palette) {
  ctx.beginPath();
  ctx.moveTo(x - r, y + r * 0.2);
  ctx.quadraticCurveTo(x, y - r * 1.2, x + r, y + r * 0.2);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s) * 1.4;
  ctx.stroke();
}

function closedEye(ctx, s, x, y, r, palette) {
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.quadraticCurveTo(x, y + r * 0.5, x + r, y);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s) * 1.3;
  ctx.stroke();
}

function openEye(ctx, s, x, y, r, palette, look, pupilScale) {
  const iris = ctx.createRadialGradient(x, y + r * 0.35, r * 0.1, x, y, r);
  iris.addColorStop(0, shade(palette.eye, 0.6));
  iris.addColorStop(0.55, palette.eye);
  iris.addColorStop(1, shade(palette.eye, -0.5));
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = iris;
  ctx.fill();
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s);
  ctx.stroke();
  const px = x + look.x * r * 0.28;
  const py = y + look.y * r * 0.22;
  ctx.beginPath();
  ctx.arc(px, py, r * 0.6 * pupilScale, 0, Math.PI * 2);
  ctx.fillStyle = '#21160f';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(px - r * 0.28, py - r * 0.32, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px + r * 0.3, py + r * 0.28, r * 0.13, 0, Math.PI * 2);
  ctx.fill();
}

export function drawEyes(ctx, s, palette, { mood, look, time }) {
  const r = EYE.r * s;
  const blinking = time % 3.7 < 0.12;
  for (const side of [-1, 1]) {
    const x = EYE.x * s * side;
    const y = EYE.y * s;
    if (mood === 'happy') happyEye(ctx, s, x, y, r, palette);
    else if (blinking && mood !== 'oops') closedEye(ctx, s, x, y, r, palette);
    else openEye(ctx, s, x, y, r, palette, look, mood === 'oops' ? 0.55 : 1);
  }
}
