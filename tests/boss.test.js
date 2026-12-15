import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePattern } from '../src/levels/parse.js';
import { resolveLanding } from '../src/core/resolve.js';
import { blastCells } from '../src/core/specials.js';
import { serveCells } from '../src/core/serve.js';
import { createRng } from '../src/core/rng.js';
import { createGameState } from '../src/game/state.js';
import { hitBoss, bossTurn, bossAlive } from '../src/game/boss.js';
import { isLevelComplete } from '../src/game/rules.js';
import { countBubbles } from '../src/core/board.js';
import { BOSSES } from '../src/config/bosses.js';
import { getLevel } from '../src/levels/index.js';

const bossLevel = { name: 't', par: 9, ceilingEvery: 9, boss: 'tortiton', pattern: ['r r X X . . . .', ' . . . . . . .'] };

test('reventar comida pegada al jefe le quita vida', () => {
  const board = parsePattern(['r r X X . . . .']);
  board[1][0] = 'r';
  const res = resolveLanding(board, 1, 0);
  assert.equal(res.popped.length, 3);
  assert.equal(res.bossHits, 1);
  assert.equal(board[0][2], 'X');
});

test('el picante no rompe el plato', () => {
  const board = parsePattern(['h X X . . . . .']);
  assert.deepEqual(blastCells(board, [[0, 0]]), [[0, 0]]);
});

test('el jefe sirve comida en huecos pegados a algo y por encima del límite', () => {
  const board = parsePattern(['X X . . . . . .']);
  const cells = serveCells(board, createRng(2), 3, 1);
  assert.equal(cells.length, 3);
  for (const [r] of cells) assert.ok(r <= 1);
});

test('vida, turno de servir y derrota', () => {
  const s = createGameState(bossLevel, 1);
  const def = BOSSES.tortiton;
  assert.equal(s.boss.hp, def.hp);
  assert.ok(!isLevelComplete(s));
  const before = countBubbles(s.board);
  for (let i = 0; i < def.serveEvery; i++) bossTurn(s);
  assert.ok(countBubbles(s.board) > before);
  hitBoss(s, def.hp, 0);
  assert.ok(!bossAlive(s));
  assert.equal(countBubbles(s.board), 0);
  assert.ok(isLevelComplete(s));
  assert.ok(s.events.some((e) => e.type === 'bossDown'));
});

test('el nivel 1-30 es el jefe del Desayuno', () => {
  assert.equal(getLevel(0, 29).boss, 'tortiton');
});
