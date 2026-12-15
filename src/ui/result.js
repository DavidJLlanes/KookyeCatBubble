// Ventana de cristal al terminar un nivel.
import { qs, onAction, setText } from './dom.js';
import { drawResultCat } from './resultCat.js';
import { BELLY } from '../config/belly.js';
import { CATS } from '../config/cats.js';

const WIN_TITLES = ['¡Superado!', '¡Qué rico!', '¡Ñam ñam!'];

function badgeText(summary, improved) {
  if (improved.newCats?.length) return `¡Nuevo gato: ${CATS[improved.newCats[0]].name}!`;
  if (!summary.won) return '';
  if (!improved.firstClear && improved.score) return '¡Nuevo récord!';
  if (!improved.firstClear && improved.stars) return '¡Más estrellas!';
  return summary.bellyFull ? `¡Barriga llena! +${BELLY.FULL_BONUS}` : '';
}

export function createResult({ onRetry, onNext, onMap, getPalette }) {
  const modal = qs('#result');
  const card = qs('.result-card', modal);
  const cat = qs('#result-cat');
  const title = qs('#result-title');
  const subtitle = qs('#result-subtitle');
  const badge = qs('#result-badge');
  const medal = qs('#result-medal');
  const stars = [...modal.querySelectorAll('.star')];
  const score = qs('#result-score');
  const shots = qs('#result-shots');
  const next = qs('[data-action="next"]', modal);

  onAction(modal, 'retry', onRetry);
  onAction(modal, 'next', onNext);
  onAction(modal, 'map', onMap);

  return {
    show(summary, improved = {}) {
      drawResultCat(cat, summary.won, getPalette());
      card.classList.toggle('is-won', summary.won);
      setText(title, summary.won ? WIN_TITLES[summary.stars - 1] : '¡Ups! No queda sitio');
      setText(subtitle, `${summary.label} · ${summary.levelName}`);
      const text = badgeText(summary, improved);
      setText(badge, text);
      badge.hidden = !text;
      const medals = improved.medals ?? [];
      setText(medal, medals.length ? `Logro: ${medals.map((m) => m.name).join(' · ')}` : '');
      medal.hidden = !medals.length;
      stars.forEach((star, i) => star.classList.toggle('is-on', i < summary.stars));
      setText(score, summary.score.toLocaleString('es-ES'));
      setText(shots, summary.shots);
      next.hidden = !(summary.won && summary.hasNext);
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('is-open'));
      (summary.won && summary.hasNext ? next : qs('[data-action="retry"]', modal)).focus();
    },
    hide() {
      modal.classList.remove('is-open');
      modal.hidden = true;
    },
  };
}
