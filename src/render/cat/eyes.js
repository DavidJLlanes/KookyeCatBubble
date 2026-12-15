// Ojos grandes y brillantes: iris con degradado, pupila grande, dos brillos,
// reflejo inferior y párpado superior marcado. Siguen la puntería, parpadean
// y cambian con el humor.
import { EYE, outlineWidth } from './geometry.js';
import { shade } from '../util/color.js';

const LID = '#3a1d0c';

function happyEye(ctx, s, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x - r, y + r * 0.25);
  ctx.quadraticCurveTo(x, y - r * 1.25, x + r, y + r * 0.25);
  ctx.strokeStyle = LID;
  ctx.lineWidth = outlineWidth(s) * 2;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function closedEye(ctx, s, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.quadraticCurveTo(x, y + r * 0.55, x + r, y);
  ctx.strokeStyle = LID;
  ctx.lineWidth = outlineWidth(s) * 1.8;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function iris(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y + r * 0.45, r * 0.05, x, y, r);
  g.addColorStop(0, shade(color, 0.65));
  g.addColorStop(0.5, color);
  g.addColorStop(1, shade(color, -0.55));
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
}

function sparkles(ctx, px, py, r) {
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(px - r * 0.3, py - r * 0.34, r * 0.3, r * 0.24, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px + r * 0.32, py + r * 0.3, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
}

function openEye(ctx, s, x, y, r, palette, look, pupilScale) {
  iris(ctx, x, y, r, palette.eye);
  const px = x + look.x * r * 0.22;
  const py = y + look.y * r * 0.18;
  ctx.beginPath();
  ctx.arc(px, py, r * 0.62 * pupilScale, 0, Math.PI * 2);
  ctx.fillStyle = '#1c0d05';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r * 0.82, Math.PI * 0.2, Math.PI * 0.8);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = r * 0.1;
  ctx.stroke();
  sparkles(ctx, px, py, r);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = LID;
  ctx.lineWidth = outlineWidth(s);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y + r * 0.08, r * 1.05, Math.PI * 1.12, Math.PI * 1.88);
  ctx.lineWidth = outlineWidth(s) * 2.2;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawEyes(ctx, s, palette, { mood, look, time }) {
  const r = EYE.r * s;
  const blinking = time % 3.7 < 0.12;
  for (const sideSign of [-1, 1]) {
    const x = EYE.x * s * sideSign;
    const y = EYE.y * s;
    if (mood === 'happy') happyEye(ctx, s, x, y, r);
    else if (blinking && mood !== 'oops') closedEye(ctx, s, x, y, r);
    else openEye(ctx, s, x, y, r, palette, look, mood === 'oops' ? 0.5 : 1);
  }
}
