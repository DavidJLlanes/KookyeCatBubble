// Sesión de juego: qué nivel se juega, acciones del jugador y aviso de fin.
import { END_DELAY } from '../config/game.js';
import { getLevel } from '../levels/index.js';
import { nextPosition } from '../journey/worlds.js';
import { createGameState } from '../game/state.js';
import { updateGame } from '../game/update.js';
import { aimAt, fire, swapLoaded } from '../game/actions.js';
import { effectsBusy } from '../game/effects.js';
import { drainEvents } from '../game/events.js';

export function createSession({ onEnd, getCat }) {
  let state = null;
  let position = { world: 0, level: 0 };
  let notified = false;

  const start = (world, level) => {
    position = { world, level };
    state = createGameState(getLevel(world, level));
    state.catId = getCat();
    notified = false;
  };

  const summary = () => ({
    won: state.status === 'won',
    stars: state.stars,
    score: state.score,
    shots: state.shotsFired,
    bellyFull: state.belly.full,
    kittensFed: state.kittens.fed,
    levelName: state.level.name,
    label: state.level.label,
    worldId: state.level.worldId,
    world: position.world,
    level: position.level,
    hasNext: nextPosition(position.world, position.level) !== null,
  });

  return {
    get state() {
      return state;
    },
    get active() {
      return state !== null && state.status === 'playing';
    },
    start,
    retry: () => start(position.world, position.level),
    next: () => {
      const next = nextPosition(position.world, position.level);
      if (next) start(next.world, next.level);
    },
    get world() {
      return position.world;
    },
    stop: () => {
      state = null;
    },
    step(dt, held) {
      if (!state) return;
      updateGame(state, dt, held);
      const finished = state.status !== 'playing' && state.endTimer >= END_DELAY;
      if (!notified && finished && !effectsBusy(state.effects)) {
        notified = true;
        onEnd(summary());
      }
    },
    aimAt: (angle) => state && aimAt(state, angle),
    fire: () => state && fire(state),
    swap: () => state && swapLoaded(state),
    drainEvents: () => (state ? drainEvents(state) : []),
  };
}
