import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePattern } from '../src/levels/parse.js';
import { resolveLanding } from '../src/core/resolve.js';
import { blastCells, chooseRainbowType } from '../src/core/specials.js';
import { isFrozen, isEdibleCode } from '../src/config/specials.js';
import { createGameState } from '../src/game/state.js';
import { feedBelly } from '../src/game/belly.js';
import { isLevelComplete } from '../src/game/rules.js';
import { pickFood } from '../src/game/foodPicker.js';
import { createRng } from '../src/core/rng.js';
import { defaultPar } from '../src/levels/par.js';

const codes = (list) => list.map(([, , code]) => code).sort().join('');

test('códigos especiales', () => {
  assert.ok(isFrozen('R'));
  assert.ok(!isFrozen('r'));
  assert.ok(!isFrozen('q'));
  assert.ok(isEdibleCode('B'));
  assert.ok(!isEdibleCode('h'));
  assert.throws(() => parsePattern(['Z r r r r r r r']));
});

test('el helado no casa y se descongela con un grupo vecino', () => {
  const board = parsePattern(['r r . R . . . .']);
  board[0][2] = 'r';
  const res = resolveLanding(board, 0, 2);
  assert.equal(res.popped.length, 3);
  assert.equal(codes(res.thawed), 'R');
  assert.equal(board[0][3], 'r');
});

test('el queso no casa y cae si se suelta', () => {
  const board = parsePattern(['r r . . . . . .', ' q . . . . . .']);
  board[0][2] = 'r';
  const res = resolveLanding(board, 0, 2);
  assert.equal(res.popped.length, 3);
  assert.equal(codes(res.floating), 'q');
});

test('pegar una bola al picante lo hace explotar en cadena', () => {
  const board = parsePattern(['b y h h g . . .', ' . . p . . . .']);
  board[1][1] = 'r';
  const res = resolveLanding(board, 1, 1);
  assert.ok(!res.matched);
  // Explotan los dos picantes y todo lo que tocan, incluida la bola nueva.
  // El arándano del borde no está al lado y sigue pegado al techo.
  assert.equal(codes(res.blasted), 'ghhpry');
  assert.equal(board[0][0], 'b');
});

test('blastCells no repite celdas', () => {
  const board = parsePattern(['h h h . . . . .']);
  assert.equal(blastCells(board, [[0, 0]]).length, 3);
});

test('el azúcar elige la comida del grupo más grande', () => {
  const board = parsePattern(['r r b . . . . .', ' b b . . . . .']);
  assert.equal(chooseRainbowType(board, 1, 2), 'b');
});

test('llenar la barriga carga una bola de azúcar', () => {
  const s = createGameState({ name: 't', par: 5, ceilingEvery: 9, pattern: ['r r r r b b b b'] }, 1);
  const before = s.current;
  feedBelly(s, 100, 0, { x: 100, y: 200 });
  assert.equal(s.current, 'w');
  assert.equal(s.next, before);
});

test('se gana aunque queden queso y picante', () => {
  const s = createGameState({ name: 't', par: 5, ceilingEvery: 9, pattern: ['q h . . . . . .'] }, 1);
  assert.ok(isLevelComplete(s));
});

test('la comida congelada cuenta para cargar bolas y para el par', () => {
  const board = parsePattern(['B B B B q q h h']);
  const rng = createRng(1);
  for (let i = 0; i < 10; i++) assert.equal(pickFood(rng, board), 'b');
  assert.equal(defaultPar(board), Math.ceil(4 / 2.4));
});
