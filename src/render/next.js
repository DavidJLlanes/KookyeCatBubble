// Bola siguiente sobre un platito de porcelana con filo dorado.
// Tocarla la intercambia con la cargada.
import { NEXT_SLOT } from '../config/game.js';
import { drawBubbleSprite } from './sprites.js';
import { ellipsePath, fillStroke } from './util/shapes.js';

function drawPlate(ctx, x, y) {
  ellipsePath(ctx, x, y + 3, 27, 7);
  ctx.fillStyle = 'rgba(120, 40, 40, 0.18)';
  ctx.fill();
  const g = ctx.createLinearGradient(x - 26, 0, x + 26, 0);
  g.addColorStop(0, '#f3e3e1');
  g.addColorStop(0.5, '#ffffff');
  g.addColorStop(1, '#ead6d4');
  ellipsePath(ctx, x, y, 26, 7.5);
  fillStroke(ctx, g, '#e2ae84', 1.6);
  ellipsePath(ctx, x, y - 0.5, 18, 4.5);
  ctx.strokeStyle = 'rgba(200, 150, 140, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawSwapHint(ctx, x, y, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(time * 0.6);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (const start of [0, Math.PI]) {
    ctx.beginPath();
    ctx.arc(0, 0, 21, start + 0.3, start + 1.2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawNext(ctx, state, pixelRatio, time) {
  const { x, y } = NEXT_SLOT;
  drawPlate(ctx, x, y + 15);
  drawSwapHint(ctx, x, y, time);
  drawBubbleSprite(ctx, state.next, x, y + Math.sin(time * 2) * 1.2, pixelRatio, 0.8);
}
