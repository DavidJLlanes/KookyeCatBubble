// Orejas y cabeza (ancha y chata, estilo exótico) con su patrón de pelaje.
import { HEAD, ovalPath, earPath, outlineWidth } from './geometry.js';
import { applyVolume } from './shading.js';

export function drawEars(ctx, s, palette, pattern) {
  for (const side of [-1, 1]) {
    earPath(ctx, s, side);
    ctx.fillStyle = pattern.earColor(palette);
    ctx.fill();
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = outlineWidth(s);
    ctx.stroke();
    earPath(ctx, s, side, 0.42);
    ctx.fillStyle = palette.earInner;
    ctx.fill();
  }
}

export function drawHead(ctx, s, palette, pattern) {
  ovalPath(ctx, s, HEAD);
  ctx.fillStyle = palette.base;
  ctx.fill();
  ctx.save();
  ovalPath(ctx, s, HEAD);
  ctx.clip();
  pattern.head(ctx, s, palette);
  applyVolume(ctx, s, HEAD);
  ctx.restore();
  ovalPath(ctx, s, HEAD);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s);
  ctx.stroke();
}
