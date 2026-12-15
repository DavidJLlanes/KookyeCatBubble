// Animación y avisos de lo que ha resuelto un disparo: estallidos, helado
// que se rompe, explosiones de picante y bolas que caen.
import { cellCenter } from '../core/hexGrid.js';
import { addPop, addFall, addBlast, addThaw } from './effects.js';
import { emit } from './events.js';

const at = (r, c, oy) => cellCenter(r, c, oy);

export function animateOutcome(state, result, oy) {
  const fx = state.effects;
  result.popped.forEach(([r, c, code], i) => {
    const p = at(r, c, oy);
    addPop(fx, p.x, p.y, code, i * 0.03);
  });
  for (const [r, c, code] of result.thawed) {
    const p = at(r, c, oy);
    addThaw(fx, p.x, p.y, code, state.rng);
  }
  result.blasted.forEach(([r, c, code], i) => {
    const p = at(r, c, oy);
    addPop(fx, p.x, p.y, code, 0.05 + i * 0.015);
    addBlast(fx, p.x, p.y, code, state.rng);
  });
  for (const [r, c, code] of result.floating) {
    const p = at(r, c, oy);
    addFall(fx, p.x, p.y, code, (state.rng() - 0.5) * 160);
  }
  if (result.popped.length) emit(state, 'pop', { count: result.popped.length });
  if (result.thawed.length) emit(state, 'thaw', { count: result.thawed.length });
  if (result.blasted.length) emit(state, 'explode', { count: result.blasted.length });
  if (result.floating.length) emit(state, 'drop', { count: result.floating.length });
}
