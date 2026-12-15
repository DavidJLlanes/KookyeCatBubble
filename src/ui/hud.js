// Barra de partida: nivel, puntos (cuentan hacia arriba) y puntitos de techo.
import { qs, setText } from './dom.js';
import { shotsUntilDrop } from '../game/state.js';

const COUNT_SPEED = 0.18;

function buildDots(container, total) {
  container.replaceChildren(...Array.from({ length: total }, () => document.createElement('span')));
}

export function createHud() {
  const level = qs('#hud-level');
  const score = qs('#hud-score');
  const dots = qs('#hud-ceiling');
  const ceilingItem = qs('#hud-ceiling-pill');
  let shown = 0;
  let dotsFor = null;

  return {
    update(state) {
      setText(level, state.level.label);
      if (state.score < shown) shown = 0;
      shown += Math.ceil((state.score - shown) * COUNT_SPEED);
      setText(score, shown.toLocaleString('es-ES'));

      if (dotsFor !== state.level) {
        buildDots(dots, state.level.ceilingEvery);
        dotsFor = state.level;
      }
      const left = shotsUntilDrop(state);
      [...dots.children].forEach((dot, i) => dot.classList.toggle('is-on', i < left));
      ceilingItem.classList.toggle('is-warning', left <= 2);
    },
  };
}
