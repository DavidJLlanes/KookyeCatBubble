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
  const bossItem = qs('#hud-boss-item');
  const bossName = qs('#hud-boss-name');
  const bossFill = qs('#hud-boss-fill');
  let shown = 0;
  let dotsFor = null;

  return {
    update(state) {
      setText(level, state.level.label);
      level.classList.toggle('is-long', state.level.label.length > 4);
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

      bossItem.hidden = !state.boss;
      bar.classList.toggle('has-boss', Boolean(state.boss));
      if (state.boss) {
        setText(bossName, state.boss.name);
        bossFill.style.width = `${(state.boss.hp / state.boss.maxHp) * 100}%`;
      }

      const left = shotsUntilDrop(state);
      [...dots.children].forEach((dot, i) => dot.classList.toggle('is-on', i < left));
      ceilingItem.classList.toggle('is-warning', left <= 2);
    },
  };
}
