// Condiciones de victoria y derrota, y estrellas.
import { RADIUS, DANGER_Y } from '../config/game.js';
import { isFoodCode } from '../config/foods.js';
import { isBoardEmpty, forEachBubble, countBubbles } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { hasKittens, kittensLeft } from './kittens.js';

export const isCleared = (board) => isBoardEmpty(board);

export const hasFood = (board) => countBubbles(board, isFoodCode) > 0;

// Con gatitos se gana al alimentarlos a todos; sin ellos, al limpiar la mesa.
export const isLevelComplete = (state) =>
  hasKittens(state) ? kittensLeft(state) === 0 : isCleared(state.board);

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
