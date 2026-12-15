import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGameState } from '../src/game/state.js';
import { fire, aimAt } from '../src/game/actions.js';
import { updateGame } from '../src/game/update.js';
import { drainEvents } from '../src/game/events.js';
import { hungryNeighbors } from '../src/game/kittens.js';
import { parsePattern } from '../src/levels/parse.js';
import { pickFood } from '../src/game/foodPicker.js';
import { createRng } from '../src/core/rng.js';
import { FIXED_DT } from '../src/config/game.js';

function runUntilLanded(state) {
  for (let i = 0; i < 600 && state.shot; i++) updateGame(state, FIXED_DT);
}

test('el parser acepta gatitos 1, 2 y 3', () => {
  const board = parsePattern(['1 r r r r r r 2', ' r r 3 r r r r']);
  assert.equal(board[0][0], '1');
  assert.equal(board[1][2], '3');
});

test('nunca se carga un gatito como bola', () => {
  const board = parsePattern(['1 1 1 1 1 1 1 r']);
  const rng = createRng(3);
  for (let i = 0; i < 20; i++) assert.equal(pickFood(rng, board), 'r');
});

test('gatitos vecinos de un grupo, sin repetir', () => {
  const board = parsePattern(['1 r r . . . . .', ' r . . . . . .']);
  const found = hungryNeighbors(board, [[0, 1], [0, 2], [1, 0]]);
  assert.deepEqual(found, [[0, 0]]);
});

test('reventar comida junto al gatito le da de comer y gana el nivel', () => {
  // Fila de fresas con un gatito en medio: al reventar las fresas, come.
  const level = { name: 't', par: 5, ceilingEvery: 9, pattern: ['r r r 1 b b b b'] };
  const s = createGameState(level, 1);
  assert.equal(s.kittens.total, 1);
  s.current = 'r';
  aimAt(s, Math.PI * 0.62);
  fire(s);
  runUntilLanded(s);
  assert.equal(s.kittens.fed, 1);
  assert.equal(s.status, 'won');
  const types = drainEvents(s).map((e) => e.type);
  assert.ok(types.includes('kitten'));
  assert.ok(types.includes('win'));
});

test('si no queda comida, los gatitos que esperan comen solos', () => {
  const level = { name: 't', par: 5, ceilingEvery: 9, pattern: ['r r r . . . . 1'] };
  const s = createGameState(level, 1);
  s.current = 'r';
  aimAt(s, Math.PI * 0.62);
  fire(s);
  runUntilLanded(s);
  assert.equal(s.status, 'won');
  assert.equal(s.kittens.fed, 1);
});
