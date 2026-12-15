// Ventana de cristal al terminar un nivel.
import { qs, onAction, setText } from './dom.js';

const WIN_TITLES = ['¡Barriga llena!', '¡Qué rico!', '¡Ñam ñam!'];

export function createResult({ onRetry, onNext, onMenu }) {
  const modal = qs('#result');
  const title = qs('#result-title');
  const subtitle = qs('#result-subtitle');
  const stars = [...modal.querySelectorAll('.star')];
  const score = qs('#result-score');
  const shots = qs('#result-shots');
  const next = qs('[data-action="next"]', modal);

  onAction(modal, 'retry', onRetry);
  onAction(modal, 'next', onNext);
  onAction(modal, 'menu', onMenu);

  return {
    show(summary) {
      setText(title, summary.won ? WIN_TITLES[summary.stars - 1] : '¡Ups! No queda sitio');
      setText(subtitle, `${summary.label} · ${summary.levelName}`);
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
