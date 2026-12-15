// Navegación entre pantallas: inicio → (gatos) → mapa del Viaje → partida → resultado.
import { WORLDS, levelCount } from '../levels/index.js';
import { worldStars, MAX_STARS } from '../journey/progress.js';
import { showScreen as show } from '../ui/screens.js';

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
    const world = WORLDS[0];
    const count = levelCount(0);
    showScreen('menu');
    menu.start(worldStars(progressService.progress, world.id, count), count * MAX_STARS);
  }

  function goJourney(worldIndex = 0) {
    stopGame();
    menu.stop();
    showScreen('journey');
    journey.show(worldIndex);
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
    finish,
    playLevel: (world, level) => play(() => session.start(world, level)),
    retry: () => play(session.retry),
    next: () => play(session.next),
  };
}
