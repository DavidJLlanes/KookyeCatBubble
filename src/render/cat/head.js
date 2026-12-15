// Orejas (con interior degradado y pelitos) y cabeza con mofletes mullidos.
import { HEAD, headPath, earPath, outlineWidth } from './geometry.js';
import { applyVolume } from './shading.js';

function drawEarFur(ctx, s, sideSign, palette) {
  ctx.strokeStyle = palette.base;
  ctx.lineWidth = outlineWidth(s) * 0.9;
  ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1] of [[0.2, -0.97, 0.25, -1.04], [0.24, -0.95, 0.3, -1.01], [0.28, -0.93, 0.33, -0.97]]) {
    ctx.beginPath();
    ctx.moveTo(x0 * s * sideSign, y0 * s);
    ctx.lineTo(x1 * s * sideSign, y1 * s);
    ctx.stroke();
  }
}

export function drawEars(ctx, s, palette, pattern) {
  for (const sideSign of [-1, 1]) {
    earPath(ctx, s, sideSign);
    ctx.fillStyle = pattern.earColor(palette);
    ctx.fill();
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = outlineWidth(s);
    ctx.stroke();
    earPath(ctx, s, sideSign, 0.4);
    const inner = ctx.createLinearGradient(0, -1.12 * s, 0, -0.9 * s);
    inner.addColorStop(0, '#ff9fb0');
    inner.addColorStop(1, palette.earInner);
    ctx.fillStyle = inner;
    ctx.fill();
    drawEarFur(ctx, s, sideSign, palette);
  }
}

export function drawHead(ctx, s, palette, pattern) {
  headPath(ctx, s);
  ctx.fillStyle = palette.base;
  ctx.fill();
  ctx.save();
  headPath(ctx, s);
  ctx.clip();
  pattern.head(ctx, s, palette);
  applyVolume(ctx, s, HEAD);
  ctx.restore();
  headPath(ctx, s);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s);
  ctx.lineJoin = 'round';
  ctx.stroke();
}
