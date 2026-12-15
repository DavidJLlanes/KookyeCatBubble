import test from 'node:test';
import assert from 'node:assert/strict';
import { CATS, CAT_UNLOCKS, DEFAULT_CAT } from '../src/config/cats.js';
import { PATTERNS } from '../src/render/cat/patterns/index.js';
import { totalStars, isCatUnlocked, unlockedCats, newlyUnlocked, nextCat, usableCat, CAT_ORDER } from '../src/journey/cats.js';
import { sanitizeCat, createCatStore, CAT_KEY } from '../src/storage/catStore.js';

const memory = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data };
};

test('cada gato tiene umbral, pelaje registrado y Suki es gratis', () => {
  assert.deepEqual(new Set(CAT_ORDER), new Set(Object.keys(CATS)));
  for (const id of Object.keys(CATS)) assert.ok(PATTERNS[CATS[id].pattern], id);
  assert.deepEqual(CAT_UNLOCKS[0], [DEFAULT_CAT, 0]);
  const needs = CAT_UNLOCKS.map(([, n]) => n);
  assert.deepEqual(needs, [...needs].sort((a, b) => a - b));
});

test('las estrellas totales suman todos los niveles', () => {
  const progress = { levels: { 'w:0': { stars: 3 }, 'w:1': { stars: 2 }, 'x:0': { stars: 1 } } };
  assert.equal(totalStars(progress), 6);
  assert.equal(totalStars(null), 0);
});

test('desbloqueo por estrellas', () => {
  assert.deepEqual(unlockedCats(0), ['suki']);
  assert.ok(isCatUnlocked('niebla', 10));
  assert.ok(!isCatUnlocked('niebla', 9));
  assert.ok(!isCatUnlocked('inventado', 999));
  assert.deepEqual(newlyUnlocked(9, 21), ['niebla', 'natilla']);
  assert.deepEqual(newlyUnlocked(21, 22), []);
  assert.deepEqual(nextCat(12), { id: 'natilla', needed: 20 });
  assert.equal(nextCat(999), null);
});

test('un gato bloqueado o raro vuelve a Suki', () => {
  assert.equal(usableCat('moka', 10), 'suki');
  assert.equal(usableCat('niebla', 10), 'niebla');
  assert.equal(sanitizeCat('toString'), 'suki');
  assert.equal(sanitizeCat(42), 'suki');
  assert.equal(sanitizeCat('galleta'), 'galleta');
});

test('el gato elegido se guarda con su clave', () => {
  const storage = memory();
  const store = createCatStore(storage);
  assert.equal(store.load(), 'suki');
  store.save('canela');
  assert.equal(storage.data.get(CAT_KEY), '"canela"');
  assert.equal(store.load(), 'canela');
});
