// Un paso de simulación de tiempo fijo.
import { AIM_TURN_SPEED, SHOT_SPEED } from '../config/game.js';
import { advanceShot } from '../core/shot.js';
import { boardOffsetY } from './state.js';
import { rotateAim } from './actions.js';
import { land } from './landing.js';
import { updateEffects } from './effects.js';
import { tickMood } from './mood.js';
import { tickBoss } from './boss.js';

// `held` = { left, right } desde el teclado.
export function updateGame(state, dt, held = {}) {
  state.time += dt;
  if (state.status === 'playing') {
    const turn = (held.left ? 1 : 0) - (held.right ? 1 : 0);
    if (turn) rotateAim(state, turn * AIM_TURN_SPEED * dt);
    if (state.shot) {
      const contact = advanceShot(state.shot, SHOT_SPEED * dt, state.board, boardOffsetY(state));
      if (contact) land(state, contact);
    }
  } else {
    state.endTimer += dt;
  }
  updateEffects(state.effects, dt);
  tickMood(state, dt);
  tickBoss(state, dt);
}
