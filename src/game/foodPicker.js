// Elige la próxima comida entre las que quedan en el tablero (la congelada
// cuenta: pronto se descongelará).
import { FOOD_CODES, isFoodCode } from '../config/foods.js';
import { RAINBOW, isFrozen, thawed } from '../config/specials.js';
import { typesOnBoard } from '../core/board.js';
import { pick } from '../core/rng.js';

function foodsOnBoard(board) {
  const types = new Set();
  for (const code of typesOnBoard(board)) {
    if (isFoodCode(code)) types.add(code);
    else if (isFrozen(code)) types.add(thawed(code));
  }
  return types;
}

export function pickFood(rng, board) {
  const types = [...foodsOnBoard(board)].sort();
  return pick(rng, types.length ? types : FOOD_CODES);
}

// Si una bola cargada ya no existe en el tablero, se cambia por otra útil.
// El azúcar arcoíris siempre sirve: no se cambia.
export function refreshLoaded(state) {
  const types = foodsOnBoard(state.board);
  if (!types.size) return;
  if (state.current !== RAINBOW && !types.has(state.current)) state.current = pickFood(state.rng, state.board);
  if (state.next !== RAINBOW && !types.has(state.next)) state.next = pickFood(state.rng, state.board);
}
