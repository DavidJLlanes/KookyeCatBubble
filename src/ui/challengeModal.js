// Ventana «¡Te han retado!» al abrir un enlace de reto.
import { qs, onAction, setText } from './dom.js';
import { getLevel } from '../levels/index.js';

export function createChallengeModal({ onAccept }) {
  const modal = qs('#challenge');
  const level = qs('#challenge-level');
  const target = qs('#challenge-target');
  let pending = null;

  const hide = () => {
    modal.classList.remove('is-open');
    modal.hidden = true;
  };

  onAction(modal, 'accept', () => {
    const challenge = pending;
    hide();
    if (challenge) onAccept(challenge);
  });
  onAction(modal, 'decline', hide);

  return {
    show(challenge) {
      pending = challenge;
      const info = getLevel(challenge.world, challenge.level);
      setText(level, `${info.label} · ${info.name}`);
      setText(target, `${challenge.score.toLocaleString('es-ES')} puntos`);
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('is-open'));
      qs('[data-action="accept"]', modal).focus();
    },
    hide,
  };
}
