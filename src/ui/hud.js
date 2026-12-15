// Barra de partida: nivel, puntos (cuentan hacia arriba) y puntitos de techo.
import { qs, setText } from './dom.js';
import { shotsUntilDrop } from '../game/state.js';
import { hasKittens } from '../game/kittens.js';

const COUNT_SPEED = 0.18;

function buildDots(container, total) {
  container.replaceChildren(...Array.from({ length: total }, () => document.createElement('span')));
}

export function createHud() {
  const level = qs('#hud-level');
  const score = qs('#hud-score');
  const dots = qs('#hud-ceiling');
  const ceilingItem = qs('#hud-ceiling-pill');
  const kittensItem = qs('#hud-kittens-item');
  const kittens = qs('#hud-kittens');
  const bar = kittensItem.parentElement;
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
      kittensItem.hidden = !hasKittens(state);
      bar.classList.toggle('has-kittens', hasKittens(state));
      if (hasKittens(state)) setText(kittens, `${state.kittens.fed}/${state.kittens.total}`);

      const left = shotsUntilDrop(state);
      [...dots.children].forEach((dot, i) => dot.classList.toggle('is-on', i < left));
      ceilingItem.classList.toggle('is-warning', left <= 2);
    },
  };
}
