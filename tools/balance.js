// Bot de equilibrado: juega cada nivel con una estrategia voraz y varias
// semillas, y muestra % de victorias, disparos medios frente al par y
// cuántas veces llena la barriga de Suki. Usa la misma resolución que el
// juego (core/resolve.js): gatitos, helado, queso y picante incluidos.
// Uso: node tools/balance.js [partidas por nivel] [mundo (1, 2...)]
import { AIM_MIN, AIM_MAX, LAUNCHER, SHOT_SPEED, FIXED_DT } from '../src/config/game.js';
import { WORLDS, getLevel } from '../src/levels/index.js';
import { createGameState, boardOffsetY } from '../src/game/state.js';
import { aimAt, fire, swapLoaded } from '../src/game/actions.js';
import { updateGame } from '../src/game/update.js';
import { createShot, advanceShot } from '../src/core/shot.js';
import { chooseSnapCell } from '../src/core/collision.js';
import { findCluster } from '../src/core/matcher.js';
import { resolveLanding } from '../src/core/resolve.js';
import { chooseRainbowType } from '../src/core/specials.js';
import { RAINBOW } from '../src/config/specials.js';

const GAMES = Number(process.argv[2]) || 8;
const ONLY_WORLD = Number(process.argv[3]) || 0;
const STEP = (AIM_MAX - AIM_MIN) / 110;

function evaluate(state, angle, type) {
  const board = state.board.map((row) => [...row]);
  const oy = boardOffsetY(state);
  const shot = createShot(LAUNCHER, angle, type);
  let contact = null;
  for (let i = 0; i < 400 && !contact; i++) contact = advanceShot(shot, SHOT_SPEED * FIXED_DT, board, oy);
  const cell = contact && chooseSnapCell(board, shot.x, shot.y, oy, contact);
  if (!cell) return -1000;
  board[cell.row][cell.col] = type === RAINBOW ? chooseRainbowType(board, cell.row, cell.col) ?? 'r' : type;
  const res = resolveLanding(board, cell.row, cell.col);
  const gained = res.popped.length + res.blasted.length + res.floating.length * 2 + res.thawed.length
    + res.kittens.length * 8 + res.bossHits * 4;
  if (!gained) return findCluster(board, cell.row, cell.col).length - cell.row * 0.05;
  return 10 + gained;
}

function bestMove(state) {
  let best = { score: -Infinity, angle: Math.PI / 2, swap: false };
  for (const swap of [false, true]) {
    const type = swap ? state.next : state.current;
    for (let a = AIM_MIN; a <= AIM_MAX; a += STEP) {
      const score = evaluate(state, a, type);
      if (score > best.score) best = { score, angle: a, swap };
    }
  }
  return best;
}

function play(level, seed) {
  const state = createGameState(level, seed);
  while (state.status === 'playing' && state.shotsFired < 200) {
    const move = bestMove(state);
    if (move.swap) swapLoaded(state);
    aimAt(state, move.angle);
    fire(state);
    while (state.shot) updateGame(state, FIXED_DT);
  }
  return state;
}

WORLDS.forEach((world, w) => {
  if (ONLY_WORLD && w !== ONLY_WORLD - 1) return;
  console.log(`\n${world.name}`);
  world.levels.forEach((_, l) => {
    const level = getLevel(w, l);
    let wins = 0;
    let shots = 0;
    let stars = 0;
    let bellies = 0;
    for (let g = 0; g < GAMES; g++) {
      const s = play(level, 1000 + g * 7919);
      if (s.status === 'won') {
        wins++;
        shots += s.shotsFired;
        stars += s.stars;
        if (s.belly.full) bellies++;
      }
    }
    const avg = wins ? (shots / wins).toFixed(1) : '-';
    const avgStars = wins ? (stars / wins).toFixed(1) : '-';
    const pct = String(Math.round((wins / GAMES) * 100)).padStart(3);
    console.log(`${level.label.padEnd(5)} ${pct}%  disparos ${String(avg).padStart(5)} / par ${String(level.par).padStart(2)}  ★${avgStars}  barriga ${String(Math.round((bellies / Math.max(1, wins)) * 100)).padStart(3)}%  ${level.name}`);
  });
});
