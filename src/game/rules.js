// Condiciones de victoria y derrota, y estrellas.
import { RADIUS, DANGER_Y } from '../config/game.js';
import { isBoardEmpty, forEachBubble } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';

export const isCleared = (board) => isBoardEmpty(board);

export function isOverflowing(board, offsetY) {
  let over = false;
  forEachBubble(board, (_, r, c) => {
    if (cellCenter(r, c, offsetY).y + RADIUS > DANGER_Y + 1) over = true;
  });
  return over;
}

export function computeStars(won, shots, par) {
  if (!won) return 0;
  if (shots <= par) return 3;
  if (shots <= Math.ceil(par * 1.4)) return 2;
  return 1;
}
