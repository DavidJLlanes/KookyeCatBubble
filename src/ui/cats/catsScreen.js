// Pantalla «Gatos»: colección de gatos, cuáles faltan y cuál acompaña a Suki.
import { qs, setText, onAction } from '../dom.js';
import { CATS } from '../../config/cats.js';
import { CAT_ORDER, isCatUnlocked, starsNeeded, nextCat } from '../../journey/cats.js';
import { createCatCard } from './catCard.js';

function nextText(stars) {
  const next = nextCat(stars);
  if (!next) return '¡Tienes todos los gatos!';
  const missing = next.needed - stars;
  return `Próximo gato: ${missing === 1 ? 'falta' : 'faltan'} ${missing} ★`;
}

export function createCatsScreen({ cats, onBack }) {
  const root = qs('#screen-cats');
  const grid = qs('#cats-grid');
  const starsLabel = qs('#cats-stars');
  const nextLabel = qs('#cats-next');

  onAction(root, 'home', onBack);

  function build() {
    const stars = cats.stars();
    const chosen = cats.id;
    grid.replaceChildren(...CAT_ORDER.filter((id) => id in CATS).map((id) => createCatCard({
      id,
      locked: !isCatUnlocked(id, stars),
      chosen: id === chosen,
      needed: starsNeeded(id),
      onChoose: (pick) => {
        if (cats.choose(pick)) build();
      },
    })));
    setText(starsLabel, stars);
    setText(nextLabel, nextText(stars));
  }

  return { show: build };
}
