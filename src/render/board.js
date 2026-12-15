// Bolas enganchadas en el tablero.
import { forEachBubble } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { boardOffsetY } from '../game/state.js';
import { drawBubbleSprite } from './sprites.js';

export function drawBoard(ctx, state, pixelRatio) {
  const oy = boardOffsetY(state);
  forEachBubble(state.board, (code, r, c) => {
    const p = cellCenter(r, c, oy);
    drawBubbleSprite(ctx, code, p.x, p.y, pixelRatio);
  });
}
