// Acciones del jugador. Solo actúan mientras la partida está en juego.
import { AIM_MIN, AIM_MAX, LAUNCHER } from '../config/game.js';
import { createShot } from '../core/shot.js';
import { pickFood } from './foodPicker.js';
import { emit } from './events.js';

const canAct = (state) => state.status === 'playing';

const clampAim = (angle) => Math.min(AIM_MAX, Math.max(AIM_MIN, angle));

export function aimAt(state, angle) {
  if (canAct(state)) state.aim = clampAim(angle);
}

export function rotateAim(state, delta) {
  if (canAct(state)) state.aim = clampAim(state.aim + delta);
}

export function fire(state) {
  if (!canAct(state) || state.shot) return false;
  state.shot = createShot(LAUNCHER, state.aim, state.current);
  state.current = state.next;
  state.next = pickFood(state.rng, state.board);
  state.shotsFired++;
  emit(state, 'shoot');
  return true;
}

export function swapLoaded(state) {
  if (!canAct(state) || state.shot) return false;
  [state.current, state.next] = [state.next, state.current];
  emit(state, 'swap');
  return true;
}
