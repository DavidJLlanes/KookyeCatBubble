import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGameState } from '../src/game/state.js';
import { fire, swapLoaded, aimAt } from '../src/game/actions.js';
import { updateGame } from '../src/game/update.js';
import { FIXED_DT, AIM_MIN, AIM_MAX } from '../src/config/game.js';

const level = { name: 't', par: 5, ceilingEvery: 3, pattern: ['r r r r r r r r'] };

function runUntilLanded(state) {
  for (let i = 0; i < 600 && state.shot; i++) updateGame(state, FIXED_DT);
}

test('apuntar respeta los límites', () => {
  const s = createGameState(level, 1);
  aimAt(s, 0);
  assert.equal(s.aim, AIM_MIN);
  aimAt(s, Math.PI);
  assert.equal(s.aim, AIM_MAX);
});

test('limpiar el tablero gana con estrellas', () => {
  const s = createGameState(level, 1);
  fire(s);
  runUntilLanded(s);
  assert.equal(s.status, 'won');
  assert.equal(s.stars, 3);
});

test('el techo baja cada N disparos', () => {
  const s = createGameState({ ...level, pattern: ['r y r y r y r y'] }, 7);
  for (let i = 0; i < 3 && s.status === 'playing'; i++) {
    s.current = 'b';
    aimAt(s, Math.PI / 2);
    fire(s);
    runUntilLanded(s);
  }
  assert.equal(s.offsetRows, 1);
});

test('cambiar bola intercambia actual y siguiente', () => {
  const s = createGameState(level, 3);
  s.current = 'r';
  s.next = 'y';
  swapLoaded(s);
  assert.deepEqual([s.current, s.next], ['y', 'r']);
});
