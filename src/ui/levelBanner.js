// Cartel al empezar un nivel: nombre, objetivo de 3 estrellas y, si el nivel
// presenta una bola especial nueva, un consejo.
import { qs, setText } from './dom.js';
import { SPECIAL_TIPS } from '../config/specials.js';

const VISIBLE_MS = 2400;
const TIP_MS = 4200;

export function createLevelBanner() {
  const banner = qs('#level-banner');
  const title = qs('#level-banner-title');
  const goal = qs('#level-banner-goal');
  const tip = qs('#level-banner-tip');
  let timer = 0;

  return {
    show(level, kittens = 0, boss = null) {
      setText(title, `${level.label} · ${level.name}`);
      const stars = `★★★ en ${level.par} disparos o menos`;
      const aim = boss ? 'Vence al jefe' : kittens ? `Da de comer a ${kittens} gatitos` : '';
      setText(goal, aim ? `${aim} · ${stars}` : stars);
      const tipText = SPECIAL_TIPS[level.intro] ?? '';
      setText(tip, tipText);
      tip.hidden = !tipText;
      clearTimeout(timer);
      banner.classList.add('is-visible');
      timer = setTimeout(() => banner.classList.remove('is-visible'), tipText ? TIP_MS : VISIBLE_MS);
    },
    hide() {
      clearTimeout(timer);
      banner.classList.remove('is-visible');
    },
  };
}
