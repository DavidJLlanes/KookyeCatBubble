// Tarjeta de un gato: retrato, nombre y estado (elegido, elegir o bloqueado).
import { CATS } from '../../config/cats.js';
import { drawCatPortrait } from './catPortrait.js';

export function createCatCard({ id, locked, chosen, needed, onChoose }) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'cat-card';
  card.classList.toggle('is-locked', locked);
  card.classList.toggle('is-chosen', chosen);
  card.disabled = locked;

  const portrait = document.createElement('canvas');
  portrait.className = 'cat-portrait';
  portrait.setAttribute('aria-hidden', 'true');
  drawCatPortrait(portrait, CATS[id], locked);

  const name = document.createElement('strong');
  name.className = 'cat-name';
  name.textContent = locked ? '???' : CATS[id].name;

  const tag = document.createElement('span');
  tag.className = 'cat-tag';
  tag.textContent = locked ? `★ ${needed}` : chosen ? 'Elegido' : 'Elegir';

  card.setAttribute('aria-label', locked
    ? `Gato bloqueado: hacen falta ${needed} estrellas`
    : `${CATS[id].name}${chosen ? ', elegido' : ''}`);
  card.setAttribute('aria-pressed', String(chosen));
  card.append(portrait, name, tag);
  if (!locked) card.addEventListener('click', () => onChoose(id));
  return card;
}
