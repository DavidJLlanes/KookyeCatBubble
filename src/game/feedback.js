// Celebración de cada jugada: partículas, puntos flotantes, frases y sacudida.
import { cellCenter } from '../core/hexGrid.js';
import { addBurst, addText, addShake } from './effects.js';

const BIG_DROP = 3;
const HUGE_DROP = 8;

export function centroid(cells, offsetY) {
  let x = 0;
  let y = 0;
  for (const [r, c] of cells) {
    const p = cellCenter(r, c, offsetY);
    x += p.x;
    y += p.y;
  }
  return { x: x / cells.length, y: y / cells.length };
}

export function dropPhrase(count) {
  if (count >= HUGE_DROP) return '¡Festín!';
  if (count >= BIG_DROP) return '¡Ñam ñam!';
  return null;
}

// `popped` = [[r, c, code]...] ya retiradas; `dropped` = número de bolas caídas.
export function celebrate(state, popped, dropped, points, offsetY) {
  for (const [r, c, code] of popped) {
    const p = cellCenter(r, c, offsetY);
    addBurst(state.effects, p.x, p.y, code, state.rng, 6);
  }
  const center = centroid(popped, offsetY);
  addText(state.effects, center.x, center.y, `+${points}`, 1);
  const phrase = dropPhrase(dropped);
  if (phrase) {
    addText(state.effects, center.x, center.y + 34, phrase, dropped >= HUGE_DROP ? 1.6 : 1.3);
    addShake(state.effects, dropped >= HUGE_DROP ? 6 : 3);
  }
}
