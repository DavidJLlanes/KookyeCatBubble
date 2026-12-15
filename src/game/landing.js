// Qué pasa cuando el disparo se engancha: el tablero lo resuelve
// core/resolve.js y aquí se puntúa, se anima y se comprueba el final.
import { RAINBOW } from '../config/specials.js';
import { chooseSnapCell } from '../core/collision.js';
import { chooseRainbowType } from '../core/specials.js';
import { resolveLanding } from '../core/resolve.js';
import { boardOffsetY } from './state.js';
import { setMood } from './mood.js';
import { popScore, dropScore, clearBonus } from './scoring.js';
import { isLevelComplete, hasFood, isOverflowing, computeStars } from './rules.js';
import { pickFood, refreshLoaded } from './foodPicker.js';
import { celebrate, centroid } from './feedback.js';
import { celebrateKittens, feedWaitingKittens } from './kittens.js';
import { feedBelly } from './belly.js';
import { animateOutcome } from './outcome.js';
import { emit } from './events.js';
import { hitBoss, bossTurn } from './boss.js';

function end(state, won) {
  state.status = won ? 'won' : 'lost';
  state.stars = computeStars(won, state.shotsFired, state.level.par);
  if (won) state.score += clearBonus(state.shotsFired, state.level.par);
  emit(state, won ? 'win' : 'lose');
}

function afterShot(state) {
  if (!hasFood(state.board)) feedWaitingKittens(state, boardOffsetY(state));
  if (isLevelComplete(state)) return end(state, true);
  bossTurn(state);
  state.shotsSinceDrop++;
  if (state.shotsSinceDrop >= state.level.ceilingEvery) {
    state.offsetRows++;
    state.shotsSinceDrop = 0;
    emit(state, 'ceiling');
  }
  if (isOverflowing(state.board, boardOffsetY(state))) return end(state, false);
  refreshLoaded(state);
}

function score(state, result, oy) {
  const eaten = [...result.popped, ...result.blasted];
  if (!eaten.length && !result.floating.length) return;
  const points = popScore(eaten.length) + dropScore(result.floating.length);
  state.score += points;
  const focus = eaten.length ? eaten : result.floating;
  celebrate(state, eaten, result.floating.length, points, oy, centroid(focus, oy));
  feedBelly(state, eaten.length, result.floating.length, centroid(focus, oy));
  setMood(state, 'happy');
}

export function land(state, contact) {
  const { shot } = state;
  state.shot = null;
  const oy = boardOffsetY(state);
  const cell = chooseSnapCell(state.board, shot.x, shot.y, oy, contact);
  if (!cell) return end(state, false);
  let type = shot.type;
  if (type === RAINBOW) {
    type = chooseRainbowType(state.board, cell.row, cell.col) ?? pickFood(state.rng, state.board);
    emit(state, 'rainbow');
  }
  state.board[cell.row][cell.col] = type;
  const result = resolveLanding(state.board, cell.row, cell.col);
  animateOutcome(state, result, oy);
  celebrateKittens(state, result.kittens, oy);
  score(state, result, oy);
  hitBoss(state, result.bossHits, oy);
  if (!result.matched && !result.blasted.length) emit(state, 'stick');
  afterShot(state);
}
