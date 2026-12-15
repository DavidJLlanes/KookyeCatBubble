// Cuerpo, barriga, manchas del cuerpo y patitas delanteras.
import { BODY, BELLY, HEAD, PAW, ovalPath, outlineWidth } from './geometry.js';
import { applyVolume, headShadowOnBody } from './shading.js';

export function drawBody(ctx, s, palette, pattern) {
  ovalPath(ctx, s, BODY);
  ctx.fillStyle = palette.base;
  ctx.fill();
  ctx.save();
  ovalPath(ctx, s, BODY);
  ctx.clip();
  ovalPath(ctx, s, BELLY);
  ctx.fillStyle = palette.belly;
  ctx.fill();
  pattern.body(ctx, s, palette);
  applyVolume(ctx, s, BODY);
  headShadowOnBody(ctx, s, HEAD);
  ctx.restore();
  ovalPath(ctx, s, BODY);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = outlineWidth(s);
  ctx.stroke();
}

export function drawPaws(ctx, s, palette, pattern) {
  for (const side of [-1, 1]) {
    const paw = { ...PAW, x: PAW.x * side };
    ovalPath(ctx, s, paw);
    ctx.fillStyle = pattern.pawColor(palette);
    ctx.fill();
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = outlineWidth(s);
    ctx.stroke();
    ctx.lineWidth = outlineWidth(s) * 0.7;
    for (const t of [-0.035, 0.035]) {
      ctx.beginPath();
      ctx.moveTo((paw.x + t) * s, (paw.y + 0.01) * s);
      ctx.lineTo((paw.x + t) * s, (paw.y + 0.055) * s);
      ctx.stroke();
    }
  }
}
