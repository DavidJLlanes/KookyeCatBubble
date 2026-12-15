// Retos en marcha: lee el reto del enlace con el que se abrió el juego,
// recuerda el que se está jugando y comparte uno nuevo.
import { encodeChallenge, parseChallenge, challengeOutcome } from '../journey/challenge.js';

// Quita el «#reto=…» de la barra de direcciones para no repetirlo al recargar.
function clearHash() {
  history.replaceState(null, '', location.pathname + location.search);
}

export function createChallengeService() {
  let active = null;

  return {
    // Reto del enlace actual (o null). Lo borra de la dirección.
    takeFromLocation() {
      const challenge = parseChallenge(location.hash);
      if (location.hash.startsWith('#reto=')) clearHash();
      return challenge;
    },
    accept(challenge) {
      active = challenge;
    },
    clear() {
      active = null;
    },
    outcome: (summary) => challengeOutcome(active, summary),
    // Comparte con el menú del móvil o copia el enlace. Devuelve 'shared',
    // 'copied' o el propio enlace si no se pudo ninguna de las dos cosas.
    async share(summary) {
      const url = `${location.origin}${location.pathname}#${encodeChallenge(summary)}`;
      const points = summary.score.toLocaleString('es-ES');
      const text = `¡Te reto en Suki Bubbles! Supera mis ${points} puntos en el nivel ${summary.label}.`;
      try {
        if (navigator.share) {
          await navigator.share({ title: 'Suki Bubbles', text, url });
          return 'shared';
        }
        await navigator.clipboard.writeText(`${text} ${url}`);
        return 'copied';
      } catch (error) {
        if (error?.name === 'AbortError') return 'cancelled';
        return url;
      }
    },
  };
}

// Ofrece el reto del enlace (al abrir y si cambia la dirección). Devuelve la
// función que lo comprueba, para llamarla al arrancar.
export function listenForChallenges(challenges, modal) {
  const offer = () => {
    const challenge = challenges.takeFromLocation();
    if (challenge) modal.show(challenge);
  };
  window.addEventListener('hashchange', offer);
  return offer;
}
