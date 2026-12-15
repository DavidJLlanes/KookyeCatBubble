// Bola siguiente, sobre un platito. Tocarla la intercambia con la cargada.
import { NEXT_SLOT } from '../config/game.js';
import { drawBubbleSprite } from './sprites.js';
import { ellipsePath, fillStroke } from './util/shapes.js';

export function drawNext(ctx, state, pixelRatio) {
  const { x, y } = NEXT_SLOT;
  ellipsePath(ctx, x, y + 15, 25, 7);
  fillStroke(ctx, 'rgba(255,255,255,0.9)', '#c99a7c', 1.5);
  drawBubbleSprite(ctx, state.next, x, y, pixelRatio, 0.78);
  ctx.strokeStyle = 'rgba(138, 79, 58, 0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, 22, Math.PI * 1.15, Math.PI * 1.55);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 22, Math.PI * 0.15, Math.PI * 0.55);
  ctx.stroke();
}
