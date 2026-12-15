// Navegación entre pantallas: inicio → (gatos) → mapa del Viaje → partida → resultado.
import { currentWorld, maxJourneyStars, isLevelPlayable, isWorldUnlocked } from '../journey/worlds.js';
import { totalStars } from '../journey/cats.js';
import { showScreen as show } from '../ui/screens.js';
import { applyWorld } from '../ui/worldTheme.js';

export function createFlow({ session, progressService, achievements, challenges, loop, refit, ui, sound }) {
  const { menu, journey, result, banner } = ui;

  function showScreen(name) {
    show(name);
    sound.screen(name);
  }

  function stopGame() {
    loop.stop();
    session.stop();
    banner.hide();
    result.hide();
  }

  function goHome() {
    stopGame();
    const progress = progressService.progress;
    applyWorld(currentWorld(progress));
    showScreen('menu');
    menu.start(totalStars(progress), maxJourneyStars());
  }

  function goJourney(worldIndex = currentWorld(progressService.progress)) {
    stopGame();
    menu.stop();
    applyWorld(worldIndex);
    showScreen('journey');
    journey.show(worldIndex);
  }

  // Pantallas sencillas que salen de la portada (ajustes, logros, gatos).
  function goPanel(name) {
    stopGame();
    menu.stop();
    showScreen(name);
    ui[name].show();
  }


  function play(startLevel) {
    result.hide();
    menu.stop();
    showScreen('game');
    startLevel();
    applyWorld(session.world);
    refit();
    banner.show(session.state.level, session.state.kittens.total, session.state.boss);
    loop.start();
  }

  function finish(summary) {
    banner.hide();
    const before = progressService.progress;
    // Un reto puede llevar a un nivel aún bloqueado: se juega, pero no cuenta.
    const counts = isLevelPlayable(before, summary.world, summary.level);
    const improved = counts ? progressService.complete(summary) : {};
    const medals = achievements.complete(summary, before);
    const shown = { ...summary, hasNext: summary.hasNext && counts };
    result.show(shown, { ...improved, medals, challenge: challenges.outcome(summary) });
  }

  return {
    goHome,
    goJourney,
    // Mapa del mundo de la partida, o el actual si ese aún está cerrado (retos).
    goMap: () => {
      const progress = progressService.progress;
      goJourney(isWorldUnlocked(progress, session.world) ? session.world : currentWorld(progress));
    },
    goCats: () => goPanel('cats'),
    goSettings: () => goPanel('settings'),
    goAchievements: () => goPanel('achievements'),
    finish,
    playLevel: (world, level) => {
      challenges.clear();
      play(() => session.start(world, level));
    },
    playChallenge: (challenge) => {
      challenges.accept(challenge);
      play(() => session.start(challenge.world, challenge.level));
    },
    retry: () => play(session.retry),
    next: () => {
      challenges.clear();
      play(session.next);
    },
  };
}
