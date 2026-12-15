// Navegación entre pantallas: inicio → (gatos) → mapa del Viaje → partida → resultado.
import { currentWorld, maxJourneyStars } from '../journey/worlds.js';
import { totalStars } from '../journey/cats.js';
import { showScreen as show } from '../ui/screens.js';
import { applyWorld } from '../ui/worldTheme.js';

export function createFlow({ session, progressService, achievements, loop, refit, ui, sound }) {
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
    const improved = progressService.complete(summary);
    const medals = achievements.complete(summary, before);
    result.show(summary, { ...improved, medals });
  }

  return {
    goHome,
    goJourney,
    goCats: () => goPanel('cats'),
    goSettings: () => goPanel('settings'),
    goAchievements: () => goPanel('achievements'),
    finish,
    playLevel: (world, level) => play(() => session.start(world, level)),
    retry: () => play(session.retry),
    next: () => play(session.next),
  };
}
