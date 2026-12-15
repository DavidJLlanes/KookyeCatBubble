import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS, getLevel, levelCount } from '../src/levels/index.js';
import { parsePattern } from '../src/levels/parse.js';
import { findFloating } from '../src/core/floating.js';
import { isOverflowing } from '../src/game/rules.js';

test('el mundo Desayuno tiene 30 niveles', () => {
  assert.equal(levelCount(0), 30);
});

test('todos los niveles son válidos y no tienen bolas sueltas', () => {
  WORLDS.forEach((world, w) => {
    world.levels.forEach((level, l) => {
      const where = `${world.id} nivel ${l + 1}`;
      const board = parsePattern(level.pattern);
      assert.equal(findFloating(board).length, 0, where);
      assert.equal(isOverflowing(board, 0), false, where);
      const full = getLevel(w, l);
      assert.ok(full.par > 0 && full.ceilingEvery > 0, where);
      assert.ok(full.name, where);
    });
  });
});

test('el parser rechaza filas mal formadas y códigos desconocidos', () => {
  assert.throws(() => parsePattern(['r r r']));
  assert.throws(() => parsePattern(['r r r r r r r z']));
});
