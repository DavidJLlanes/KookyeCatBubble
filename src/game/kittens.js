// Gatitos comensales: comen cuando revienta comida a su lado, cuando vuelan
// con el picante o cuando se sueltan del techo. Un nivel con gatitos se gana
// al alimentarlos a todos.
import { isKittenCode, KITTEN_CHEERS } from '../config/diners.js';
import { countBubbles, cellsWhere } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { neighborsWhere } from '../core/specials.js';
import { addDiner, addText } from './effects.js';
import { emit } from './events.js';

export const createKittens = (board) => ({ total: countBubbles(board, isKittenCode), fed: 0 });

export const hasKittens = (state) => state.kittens.total > 0;

export const kittensLeft = (state) => state.kittens.total - state.kittens.fed;

// Gatitos vecinos de las celdas indicadas (sin repetir).
export const hungryNeighbors = (board, cells) => neighborsWhere(board, cells, isKittenCode);

// `taken` = [[r, c, código]...] ya retirados del tablero.
export function celebrateKittens(state, taken, offsetY) {
  if (!taken.length) return;
  taken.forEach(([r, c, code], i) => {
    const p = cellCenter(r, c, offsetY);
    addDiner(state.effects, p.x, p.y, code, i * 0.08);
    const cheer = KITTEN_CHEERS[(state.kittens.fed + i) % KITTEN_CHEERS.length];
    addText(state.effects, p.x, p.y - 26, cheer, 0.9);
  });
  state.kittens.fed += taken.length;
  emit(state, 'kitten', { count: taken.length });
}

// Cuando ya no queda comida, los que esperan comen de lo que sobra.
export function feedWaitingKittens(state, offsetY) {
  const taken = cellsWhere(state.board, isKittenCode).map(([r, c]) => {
    const code = state.board[r][c];
    state.board[r][c] = null;
    return [r, c, code];
  });
  celebrateKittens(state, taken, offsetY);
}
