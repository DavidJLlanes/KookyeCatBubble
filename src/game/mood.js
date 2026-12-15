// Expresión de Suki: idle, happy u oops, con duración limitada.
import { MOOD_TIME } from '../config/game.js';

export function setMood(state, name, duration = MOOD_TIME) {
  state.mood = { name, time: duration };
}

export function tickMood(state, dt) {
  if (state.status === 'won') return setMood(state, 'happy', Infinity);
  if (state.status === 'lost') return setMood(state, 'oops', Infinity);
  if (state.mood.name === 'idle') return;
  state.mood.time -= dt;
  if (state.mood.time <= 0) state.mood = { name: 'idle', time: 0 };
}
