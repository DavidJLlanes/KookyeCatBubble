// Cartel de cristal al empezar un nivel: nombre y objetivo de 3 estrellas.
import { qs, setText } from './dom.js';

const VISIBLE_MS = 2400;

export function createLevelBanner() {
  const banner = qs('#level-banner');
  const title = qs('#level-banner-title');
  const goal = qs('#level-banner-goal');
  let timer = 0;

  return {
    show(level, kittens = 0) {
      setText(title, `${level.label} · ${level.name}`);
      const stars = `★★★ en ${level.par} disparos o menos`;
      setText(goal, kittens ? `Da de comer a ${kittens} gatitos · ${stars}` : stars);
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
