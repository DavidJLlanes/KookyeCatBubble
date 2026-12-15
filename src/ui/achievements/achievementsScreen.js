// Pantalla «Logros»: medallas ganadas primero y, en las que faltan, cuánto queda.
import { qs, setText, onAction } from '../dom.js';
import { medalSvg } from './medal.js';

function card(a) {
  const el = document.createElement('li');
  el.className = `achievement${a.earned ? ' is-earned' : ''}`;
  const bar = a.earned || a.goal === 1 ? '' : `<span class="achievement-bar"><span style="width:${(a.value / a.goal) * 100}%"></span></span><span class="achievement-count">${a.value} / ${a.goal}</span>`;
  el.innerHTML = `${medalSvg(a.icon, a.tier, a.earned)}<span class="achievement-text"><strong>${a.name}</strong><span>${a.desc}</span>${bar}</span>`;
  return el;
}

export function createAchievementsScreen({ achievements, onBack }) {
  const root = qs('#screen-achievements');
  const list = qs('#achievements-list');
  const count = qs('#achievements-count');
  onAction(root, 'home', onBack);

  return {
    show() {
      const all = achievements.list();
      const sorted = [...all.filter((a) => a.earned), ...all.filter((a) => !a.earned)];
      list.replaceChildren(...sorted.map(card));
      setText(count, `${all.filter((a) => a.earned).length}/${all.length}`);
      qs('.achievements-scroll', root).scrollTop = 0;
    },
  };
}
