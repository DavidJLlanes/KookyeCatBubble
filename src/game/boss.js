// Jefe de la partida: vida, daño, comida que sirve y derrota.
import { BOSSES, isBossCode } from '../config/bosses.js';
import { DANGER_ROW } from '../config/game.js';
import { cellsWhere, forEachBubble, removeCells } from '../core/board.js';
import { cellCenter } from '../core/hexGrid.js';
import { serveCells } from '../core/serve.js';
import { pickFood } from './foodPicker.js';
import { addText, addShake, addFall, addBurst } from './effects.js';
import { emit } from './events.js';

const SERVE_MARGIN = 3;
export const HURT_TIME = 0.5;

export function createBoss(level) {
  const def = BOSSES[level.boss];
  if (!def) return null;
  return { id: level.boss, name: def.name, hp: def.hp, maxHp: def.hp, untilServe: def.serveEvery, hurt: 0, serving: 0 };
}

export const bossAlive = (state) => Boolean(state.boss) && state.boss.hp > 0;

export function bossCenter(board, offsetY) {
  const cells = cellsWhere(board, isBossCode);
  if (!cells.length) return null;
  let x = 0;
  let y = 0;
  for (const [r, c] of cells) {
    const p = cellCenter(r, c, offsetY);
    x += p.x;
    y += p.y;
  }
  return { x: x / cells.length, y: y / cells.length };
}

// Derrota: el plato desaparece y todo lo que queda se viene abajo.
function defeat(state, offsetY, at) {
  removeCells(state.board, cellsWhere(state.board, isBossCode));
  const rest = [];
  forEachBubble(state.board, (code, r, c) => rest.push([r, c, code]));
  for (const [r, c, code] of rest) {
    const p = cellCenter(r, c, offsetY);
    addFall(state.effects, p.x, p.y, code, (state.rng() - 0.5) * 220);
    state.board[r][c] = null;
  }
  for (let i = 0; i < 4; i++) addBurst(state.effects, at.x + (i - 1.5) * 20, at.y, 'w', state.rng, 8);
  addText(state.effects, at.x, at.y + 20, '¡Plato vencido!', 1.7);
  addShake(state.effects, 8);
  emit(state, 'bossDown');
}

export function hitBoss(state, hits, offsetY) {
  if (!bossAlive(state) || hits <= 0) return;
  const at = bossCenter(state.board, offsetY);
  state.boss.hp = Math.max(0, state.boss.hp - hits);
  state.boss.hurt = HURT_TIME;
  addText(state.effects, at.x, at.y + 30, `-${hits}`, 1.3);
  addShake(state.effects, 2 + hits);
  emit(state, 'bossHit', { count: hits });
  if (state.boss.hp === 0) defeat(state, offsetY, at);
}

// Cada pocos disparos, el jefe sirve comida nueva en huecos libres.
export function bossTurn(state) {
  if (!bossAlive(state)) return;
  const def = BOSSES[state.boss.id];
  state.boss.untilServe--;
  if (state.boss.untilServe > 0) return;
  state.boss.untilServe = def.serveEvery;
  const maxRow = DANGER_ROW - state.offsetRows - SERVE_MARGIN;
  const cells = serveCells(state.board, state.rng, def.serveCount, maxRow);
  for (const [r, c] of cells) state.board[r][c] = pickFood(state.rng, state.board);
  if (cells.length) {
    state.boss.serving = HURT_TIME;
    emit(state, 'bossServe', { count: cells.length });
  }
}

export function tickBoss(state, dt) {
  if (!state.boss) return;
  state.boss.hurt = Math.max(0, state.boss.hurt - dt);
  state.boss.serving = Math.max(0, state.boss.serving - dt);
}
