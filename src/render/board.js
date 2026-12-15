// Bolas enganchadas: primero todas las sombras, luego todas las bolas
// (así una sombra nunca tapa a una bola vecina).
import { forEachBubble } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { boardOffsetY } from '../game/state.js';
import { drawBubbleSprite, drawShadowSprite } from './sprites.js';
import { isBossCode } from '../config/bosses.js';

export function drawBoard(ctx, state, pixelRatio) {
  const oy = boardOffsetY(state);
  const cells = [];
  forEachBubble(state.board, (code, r, c) => {
    if (!isBossCode(code)) cells.push([code, cellCenter(r, c, oy)]);
  });
  for (const [, p] of cells) drawShadowSprite(ctx, p.x, p.y + 3, pixelRatio);
  for (const [code, p] of cells) drawBubbleSprite(ctx, code, p.x, p.y, pixelRatio);
}
