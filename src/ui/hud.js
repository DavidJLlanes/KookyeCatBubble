// Marcadores de cristal: nivel, puntos y disparos hasta que baje el techo.
import { qs, setText } from './dom.js';
import { shotsUntilDrop } from '../game/state.js';

export function createHud() {
  const level = qs('#hud-level');
  const score = qs('#hud-score');
  const ceiling = qs('#hud-ceiling');
  const ceilingPill = qs('#hud-ceiling-pill');

  return {
    update(state) {
      setText(level, state.level.label);
      setText(score, state.score.toLocaleString('es-ES'));
      const left = shotsUntilDrop(state);
      setText(ceiling, left);
      ceilingPill.classList.toggle('is-warning', left <= 2);
    },
  };
}
