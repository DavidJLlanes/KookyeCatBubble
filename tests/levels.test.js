import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS, getLevel } from '../src/levels/index.js';
import { parsePattern } from '../src/levels/parse.js';
import { findFloating } from '../src/core/floating.js';

test('todos los niveles se leen y no tienen bolas sueltas', () => {
  WORLDS.forEach((world, w) => {
    world.levels.forEach((level, l) => {
      const board = parsePattern(level.pattern);
      assert.equal(findFloating(board).length, 0, `${world.id} nivel ${l + 1}`);
      assert.ok(level.par > 0 && level.ceilingEvery > 0);
      assert.ok(getLevel(w, l));
    });
  });
});

test('el parser rechaza filas mal formadas y códigos desconocidos', () => {
  assert.throws(() => parsePattern(['r r r']));
  assert.throws(() => parsePattern(['r r r r r r r z']));
});
