// Extras del resultado: logros ganados, cómo fue el reto y botón para retar.
import { qs, onAction, setText } from './dom.js';

const SHARE_LABEL = 'Retar a un amigo';
const SHARE_DONE = { shared: '¡Reto enviado!', copied: '¡Enlace copiado!' };

function challengeText(outcome) {
  if (!outcome) return '';
  if (outcome.beaten) return '¡Reto superado!';
  return `Reto: faltaron ${outcome.missing.toLocaleString('es-ES')} puntos`;
}

export function createResultExtras(modal, { onShare }) {
  const medal = qs('#result-medal');
  const challenge = qs('#result-challenge');
  const share = qs('[data-action="share"]', modal);
  const shareLabel = qs('#share-label');
  let current = null;

  onAction(modal, 'share', async () => {
    if (!current) return;
    const result = await onShare(current);
    if (SHARE_DONE[result]) setText(shareLabel, SHARE_DONE[result]);
    else if (result !== 'cancelled') {
      setText(challenge, result);
      challenge.hidden = false;
    }
  });

  return {
    show(summary, improved) {
      current = summary;
      const medals = improved.medals ?? [];
      setText(medal, medals.length ? `Logro: ${medals.map((m) => m.name).join(' · ')}` : '');
      medal.hidden = !medals.length;
      const text = challengeText(improved.challenge);
      setText(challenge, text);
      challenge.hidden = !text;
      setText(shareLabel, SHARE_LABEL);
      share.hidden = !summary.won;
    },
  };
}
