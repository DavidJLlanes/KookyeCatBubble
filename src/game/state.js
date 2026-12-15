// Estado inicial de una partida a partir de un nivel.
import { AIM_START, ROW_HEIGHT } from '../config/game.js';
import { createRng } from '../core/rng.js';
import { parsePattern } from '../levels/parse.js';
import { createEffects } from './effects.js';
import { pickFood } from './foodPicker.js';
import { createKittens } from './kittens.js';
import { createBelly } from './belly.js';
import { createBoss } from './boss.js';

export function createGameState(level, seed = Date.now()) {
  const rng = createRng(seed);
  const board = parsePattern(level.pattern);
  return {
    level,
    seed,
    rng,
    board,
    offsetRows: 0,
    shotsFired: 0,
    shotsSinceDrop: 0,
    score: 0,
    aim: AIM_START,
    current: pickFood(rng, board),
    next: pickFood(rng, board),
    shot: null,
    effects: createEffects(),
    events: [],
    kittens: createKittens(board),
    belly: createBelly(board),
    boss: createBoss(level),
    mood: { name: 'idle', time: 0 },
    status: 'playing',
    stars: 0,
    endTimer: 0,
    time: 0,
  };
}

export const boardOffsetY = (state) => state.offsetRows * ROW_HEIGHT;

export const shotsUntilDrop = (state) => state.level.ceilingEvery - state.shotsSinceDrop;
