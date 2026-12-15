// Cartel de cristal al empezar un nivel: nombre y objetivo de 3 estrellas.
import { qs, setText } from './dom.js';

const VISIBLE_MS = 2400;

export function createLevelBanner() {
  const banner = qs('#level-banner');
  const title = qs('#level-banner-title');
  const goal = qs('#level-banner-goal');
  let timer = 0;

  return {
    show(level) {
      setText(title, `${level.label} · ${level.name}`);
      setText(goal, `★★★ con ${level.par} disparos o menos`);
      clearTimeout(timer);
      banner.classList.add('is-visible');
      timer = setTimeout(() => banner.classList.remove('is-visible'), VISIBLE_MS);
    },
    hide() {
      clearTimeout(timer);
      banner.classList.remove('is-visible');
    },
  };
}
