// Bolas estallando (crecen y se desvanecen) y bolas cayendo.
import { POP_TIME } from '../config/game.js';
import { drawBubbleSprite } from './sprites.js';

function drawPops(ctx, pops, pixelRatio) {
  for (const p of pops) {
    if (p.t < 0) {
      drawBubbleSprite(ctx, p.type, p.x, p.y, pixelRatio);
      continue;
    }
    const k = p.t / POP_TIME;
    ctx.globalAlpha = 1 - k;
    drawBubbleSprite(ctx, p.type, p.x, p.y, pixelRatio, 1 + k * 0.6);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2 * (1 - k);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 18 + k * 22, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawFalls(ctx, falls, pixelRatio) {
  for (const f of falls) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);
    drawBubbleSprite(ctx, f.type, 0, 0, pixelRatio);
    ctx.restore();
  }
}

export function drawEffects(ctx, effects, pixelRatio) {
  drawFalls(ctx, effects.falls, pixelRatio);
  drawPops(ctx, effects.pops, pixelRatio);
}
