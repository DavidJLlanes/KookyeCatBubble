// Gatitos comensales: comen cuando revienta comida a su lado o cuando se
// sueltan del techo. Un nivel con gatitos se gana al alimentarlos a todos.
import { isKittenCode, KITTEN_CHEERS } from '../config/diners.js';
import { countBubbles, cellsWhere, removeCells } from '../core/board.js';
import { neighbors, cellKey, cellCenter } from '../core/hexGrid.js';
import { addDiner, addText } from './effects.js';
import { emit } from './events.js';

export const createKittens = (board) => ({ total: countBubbles(board, isKittenCode), fed: 0 });

export const hasKittens = (state) => state.kittens.total > 0;

export const kittensLeft = (state) => state.kittens.total - state.kittens.fed;

// Gatitos vecinos de las celdas indicadas (sin repetir).
export function hungryNeighbors(board, cells) {
  const found = new Map();
  for (const [r, c] of cells) {
    for (const [nr, nc] of neighbors(r, c, board.length)) {
      if (isKittenCode(board[nr][nc])) found.set(cellKey(nr, nc), [nr, nc]);
    }
  }
  return [...found.values()];
}

export const allKittenCells = (board) => cellsWhere(board, isKittenCode);

export function feedKittens(state, cells, offsetY) {
  if (!cells.length) return;
  cells.forEach(([r, c], i) => {
    const p = cellCenter(r, c, offsetY);
    addDiner(state.effects, p.x, p.y, state.board[r][c], i * 0.08);
    const cheer = KITTEN_CHEERS[(state.kittens.fed + i) % KITTEN_CHEERS.length];
    addText(state.effects, p.x, p.y - 26, cheer, 0.9);
  });
  removeCells(state.board, cells);
  state.kittens.fed += cells.length;
  emit(state, 'kitten', { count: cells.length });
}
