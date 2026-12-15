// Elige la próxima comida entre las que quedan en el tablero.
import { FOOD_CODES, isFoodCode } from '../config/foods.js';
import { typesOnBoard } from '../core/board.js';
import { pick } from '../core/rng.js';

const foodsOnBoard = (board) => new Set([...typesOnBoard(board)].filter(isFoodCode));

export function pickFood(rng, board) {
  const types = [...foodsOnBoard(board)].sort();
  return pick(rng, types.length ? types : FOOD_CODES);
}

// Si una bola cargada ya no existe en el tablero, se cambia por otra útil.
export function refreshLoaded(state) {
  const types = foodsOnBoard(state.board);
  if (!types.size) return;
  if (!types.has(state.current)) state.current = pickFood(state.rng, state.board);
  if (!types.has(state.next)) state.next = pickFood(state.rng, state.board);
}
