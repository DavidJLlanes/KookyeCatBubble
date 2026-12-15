// Navegación entre pantallas: inicio → (gatos) → mapa del Viaje → partida → resultado.
import { currentWorld, maxJourneyStars } from '../journey/worlds.js';
import { totalStars } from '../journey/cats.js';
import { showScreen as show } from '../ui/screens.js';
import { applyWorld } from '../ui/worldTheme.js';

export function createFlow({ session, progressService, loop, refit, ui, sound }) {
  const { menu, journey, result, banner, cats } = ui;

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

  function goSettings() {
    stopGame();
    menu.stop();
    showScreen('settings');
    ui.settings.show();
  }

  function goCats() {
    stopGame();
    menu.stop();
    showScreen('cats');
    cats.show();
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
    result.show(summary, progressService.complete(summary));
  }

  return {
    goHome,
    goJourney,
    goCats,
    goSettings,
    finish,
    playLevel: (world, level) => play(() => session.start(world, level)),
    retry: () => play(session.retry),
    next: () => play(session.next),
  };
}
