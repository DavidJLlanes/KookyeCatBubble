// Qué pasa cuando el disparo se engancha: estallar grupos, soltar las que
// cuelgan, bajar el techo y comprobar victoria o derrota.
import { MATCH_MIN } from '../config/game.js';
import { chooseSnapCell } from '../core/collision.js';
import { findCluster } from '../core/matcher.js';
import { findFloating } from '../core/floating.js';
import { removeCells } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { boardOffsetY } from './state.js';
import { addPop, addFall } from './effects.js';
import { setMood } from './mood.js';
import { popScore, dropScore, clearBonus } from './scoring.js';
import { isCleared, isOverflowing, computeStars } from './rules.js';
import { refreshLoaded } from './foodPicker.js';
import { celebrate } from './feedback.js';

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
}

function afterShot(state) {
  if (isCleared(state.board)) return end(state, true);
  state.shotsSinceDrop++;
  if (state.shotsSinceDrop >= state.level.ceilingEvery) {
    state.offsetRows++;
    state.shotsSinceDrop = 0;
  }
  if (isOverflowing(state.board, boardOffsetY(state))) return end(state, false);
  refreshLoaded(state);
}

export function land(state, contact) {
  const { shot } = state;
  state.shot = null;
  const cell = chooseSnapCell(state.board, shot.x, shot.y, boardOffsetY(state), contact);
  if (!cell) return end(state, false);
  state.board[cell.row][cell.col] = shot.type;
  const cluster = findCluster(state.board, cell.row, cell.col);
  if (cluster.length >= MATCH_MIN) {
    const popped = cluster.map(([r, c]) => [r, c, state.board[r][c]]);
    popCells(state, cluster);
    const floating = findFloating(state.board);
    dropCells(state, floating);
    const points = popScore(cluster.length) + dropScore(floating.length);
    state.score += points;
    celebrate(state, popped, floating.length, points, boardOffsetY(state));
    setMood(state, 'happy');
  }
  afterShot(state);
}
