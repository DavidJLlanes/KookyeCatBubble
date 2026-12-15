// Barriga de Suki: se llena con cada bola comida (las que caen cuentan
// doble). Al llenarse da una bonificación una sola vez por nivel.
import { BELLY } from '../config/belly.js';
import { isFoodCode } from '../config/foods.js';
import { isKittenCode } from '../config/diners.js';
import { countBubbles } from '../core/board.js';
import { addText, addShake } from './effects.js';
import { emit } from './events.js';

// El texto sube al desvanecerse: que no se salga por arriba del tablero.
const TEXT_TOP = 150;

export function createBelly(board) {
  const food = countBubbles(board, isFoodCode);
  const factor = countBubbles(board, isKittenCode) ? BELLY.KITTEN_CAPACITY_FACTOR : BELLY.CAPACITY_FACTOR;
  return { fill: 0, capacity: Math.max(1, Math.round(food * factor)), full: false };
}

export const bellyRatio = (belly) => Math.min(1, belly.fill / belly.capacity);

export function feedBelly(state, popped, dropped, at) {
  const { belly } = state;
  if (belly.full) return;
  belly.fill += popped * BELLY.POP_WEIGHT + dropped * BELLY.DROP_WEIGHT;
  if (belly.fill < belly.capacity) return;
  belly.full = true;
  state.score += BELLY.FULL_BONUS;
  const x = Math.min(240, Math.max(80, at.x));
  const y = Math.max(TEXT_TOP, at.y);
  addText(state.effects, x, y, '¡Barriga llena!', 1.5);
  addText(state.effects, x, y + 30, `+${BELLY.FULL_BONUS}`, 1.1);
  addShake(state.effects, 4);
  emit(state, 'belly');
}
