// Nariz, boca, coloretes y bigotes. Los ojos están en eyes.js.
import { NOSE_Y, outlineWidth } from './geometry.js';
import { drawEyes } from './eyes.js';

function drawNose(ctx, s, palette) {
  const y = NOSE_Y * s;
  ctx.beginPath();
  ctx.moveTo(-0.032 * s, y - 0.016 * s);
  ctx.quadraticCurveTo(0, y - 0.03 * s, 0.032 * s, y - 0.016 * s);
  ctx.quadraticCurveTo(0, y + 0.03 * s, -0.032 * s, y - 0.016 * s);
  const g = ctx.createLinearGradient(0, y - 0.03 * s, 0, y + 0.02 * s);
  g.addColorStop(0, '#ffc2cb');
  g.addColorStop(1, palette.nose);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(160, 60, 70, 0.6)';
  ctx.lineWidth = s * 0.006;
  ctx.stroke();
}

function drawMouth(ctx, s, palette, mood) {
  const y = NOSE_Y * s + 0.012 * s;
  const w = 0.03 * s;
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s) * 0.8;
  if (mood === 'oops') {
    ctx.beginPath();
    ctx.ellipse(0, y + 0.035 * s, 0.022 * s, 0.028 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
    return;
  }
  ctx.beginPath();
  ctx.arc(-w, y, w, 0, Math.PI);
  ctx.moveTo(0, y);
  ctx.arc(w, y, w, Math.PI, 0, true);
  ctx.stroke();
  if (mood === 'happy') {
    ctx.beginPath();
    ctx.ellipse(0, y + 0.035 * s, 0.03 * s, 0.022 * s, 0, 0, Math.PI);
    ctx.fillStyle = '#e8737f';
    ctx.fill();
  }
}

function drawBlush(ctx, s, palette) {
  ctx.fillStyle = palette.blush;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(side * 0.25 * s, -0.6 * s, 0.065 * s, 0.035 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWhiskers(ctx, s, palette) {
  ctx.strokeStyle = palette.outline;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = s * 0.008;
  for (const side of [-1, 1]) {
    for (const tilt of [-0.03, 0, 0.03]) {
      ctx.beginPath();
      ctx.moveTo(side * 0.2 * s, (-0.6 + tilt * 0.4) * s);
      ctx.lineTo(side * 0.42 * s, (-0.6 + tilt * 1.6) * s);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

export function drawFace(ctx, s, palette, opts) {
  drawBlush(ctx, s, palette);
  drawEyes(ctx, s, palette, opts);
  drawNose(ctx, s, palette);
  drawMouth(ctx, s, palette, opts.mood);
  drawWhiskers(ctx, s, palette);
}
