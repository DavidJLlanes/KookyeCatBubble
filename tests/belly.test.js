import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBelly, feedBelly, bellyRatio } from '../src/game/belly.js';
import { createEffects } from '../src/game/effects.js';
import { parsePattern } from '../src/levels/parse.js';
import { BELLY } from '../src/config/belly.js';

const fakeState = (pattern) => ({
  belly: createBelly(parsePattern(pattern)),
  effects: createEffects(),
  events: [],
  score: 0,
});

test('la capacidad depende de la comida, no de los gatitos', () => {
  const plain = createBelly(parsePattern(['r r r r r r r r']));
  assert.equal(plain.capacity, Math.round(8 * BELLY.CAPACITY_FACTOR));
  const withKittens = createBelly(parsePattern(['r r r r r r 1 1']));
  assert.equal(withKittens.capacity, Math.round(6 * BELLY.KITTEN_CAPACITY_FACTOR));
});

test('las que caen llenan el doble y la barriga llena premia una vez', () => {
  const s = fakeState(['r r r r r r r r']);
  feedBelly(s, 3, 0, { x: 0, y: 0 });
  assert.equal(s.belly.fill, 3);
  feedBelly(s, 3, 3, { x: 0, y: 0 });
  assert.equal(s.belly.full, true);
  assert.equal(s.score, BELLY.FULL_BONUS);
  assert.equal(bellyRatio(s.belly), 1);
  feedBelly(s, 3, 3, { x: 0, y: 0 });
  assert.equal(s.score, BELLY.FULL_BONUS);
  assert.deepEqual(s.events.map((e) => e.type), ['belly']);
});
