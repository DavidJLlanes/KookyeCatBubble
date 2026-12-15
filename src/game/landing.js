// Qué pasa cuando el disparo se engancha: estallar grupos, dar de comer a
// los gatitos vecinos, soltar lo que cuelga, llenar la barriga, bajar el
// techo y comprobar victoria o derrota.
import { MATCH_MIN } from '../config/game.js';
import { isKittenCode } from '../config/diners.js';
import { chooseSnapCell } from '../core/collision.js';
import { findCluster } from '../core/matcher.js';
import { findFloating } from '../core/floating.js';
import { removeCells } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { boardOffsetY } from './state.js';
import { addPop, addFall } from './effects.js';
import { setMood } from './mood.js';
import { popScore, dropScore, clearBonus } from './scoring.js';
import { isLevelComplete, hasFood, isOverflowing, computeStars } from './rules.js';
import { refreshLoaded } from './foodPicker.js';
import { celebrate, centroid } from './feedback.js';
import { hungryNeighbors, feedKittens, allKittenCells } from './kittens.js';
import { feedBelly } from './belly.js';
import { emit } from './events.js';

function popCells(state, cells) {
  const oy = boardOffsetY(state);
  cells.forEach(([r, c], i) => {
    const p = cellCenter(r, c, oy);
    addPop(state.effects, p.x, p.y, state.board[r][c], i * 0.03);
  });
  removeCells(state.board, cells);
}

function dropCells(state, cells) {
  const oy = boardOffsetY(state);
  for (const [r, c] of cells) {
    const p = cellCenter(r, c, oy);
    addFall(state.effects, p.x, p.y, state.board[r][c], (state.rng() - 0.5) * 160);
  }
  removeCells(state.board, cells);
}

function end(state, won) {
  state.status = won ? 'won' : 'lost';
  state.stars = computeStars(won, state.shotsFired, state.level.par);
  if (won) state.score += clearBonus(state.shotsFired, state.level.par);
  emit(state, won ? 'win' : 'lose');
}

function afterShot(state) {
  // Si ya no queda comida, los gatitos que esperan comen de lo que sobra.
  if (!hasFood(state.board)) feedKittens(state, allKittenCells(state.board), boardOffsetY(state));
  if (isLevelComplete(state)) return end(state, true);
  state.shotsSinceDrop++;
  if (state.shotsSinceDrop >= state.level.ceilingEvery) {
    state.offsetRows++;
    state.shotsSinceDrop = 0;
    emit(state, 'ceiling');
  }
  if (isOverflowing(state.board, boardOffsetY(state))) return end(state, false);
  refreshLoaded(state);
}

function eat(state, cluster) {
  const oy = boardOffsetY(state);
  const popped = cluster.map(([r, c]) => [r, c, state.board[r][c]]);
  const center = centroid(popped, oy);
  const diners = hungryNeighbors(state.board, cluster);
  popCells(state, cluster);
  feedKittens(state, diners, oy);
  const floating = findFloating(state.board);
  const fallingKittens = floating.filter(([r, c]) => isKittenCode(state.board[r][c]));
  const fallingFood = floating.filter(([r, c]) => !isKittenCode(state.board[r][c]));
  feedKittens(state, fallingKittens, oy);
  dropCells(state, fallingFood);
  const points = popScore(cluster.length) + dropScore(fallingFood.length);
  state.score += points;
  celebrate(state, popped, fallingFood.length, points, oy);
  emit(state, 'pop', { count: cluster.length });
  if (fallingFood.length) emit(state, 'drop', { count: fallingFood.length });
  feedBelly(state, cluster.length, fallingFood.length, center);
  setMood(state, 'happy');
}

export function land(state, contact) {
  const { shot } = state;
  state.shot = null;
  const cell = chooseSnapCell(state.board, shot.x, shot.y, boardOffsetY(state), contact);
  if (!cell) return end(state, false);
  state.board[cell.row][cell.col] = shot.type;
  const cluster = findCluster(state.board, cell.row, cell.col);
  if (cluster.length >= MATCH_MIN) eat(state, cluster);
  else emit(state, 'stick');
  afterShot(state);
}
