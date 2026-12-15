import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyProgress, recordResult, isUnlocked, worldStars, currentLevel, getRecord,
} from '../src/journey/progress.js';
import { sanitizeProgress } from '../src/journey/sanitize.js';
import { mapLayout } from '../src/journey/mapLayout.js';
import { createProgressStore, PROGRESS_KEY } from '../src/storage/progressStore.js';

const W = 'desayuno';

test('solo el primer nivel empieza desbloqueado', () => {
  const p = emptyProgress();
  assert.equal(isUnlocked(p, W, 0), true);
  assert.equal(isUnlocked(p, W, 1), false);
});

test('ganar desbloquea el siguiente y guarda lo mejor', () => {
  let { progress } = recordResult(emptyProgress(), W, 0, { stars: 2, score: 900 });
  assert.equal(isUnlocked(progress, W, 1), true);
  const worse = recordResult(progress, W, 0, { stars: 1, score: 500 });
  assert.equal(worse.improved.stars, false);
  assert.deepEqual(getRecord(worse.progress, W, 0), { stars: 2, score: 900 });
  ({ progress } = recordResult(progress, W, 0, { stars: 3, score: 700 }));
  assert.deepEqual(getRecord(progress, W, 0), { stars: 3, score: 900 });
});

test('perder no cambia nada', () => {
  const p = emptyProgress();
  assert.equal(recordResult(p, W, 0, { stars: 0, score: 300 }).progress, p);
});

test('cuenta estrellas y nivel actual', () => {
  let p = emptyProgress();
  p = recordResult(p, W, 0, { stars: 3, score: 1 }).progress;
  p = recordResult(p, W, 1, { stars: 2, score: 1 }).progress;
  assert.equal(worldStars(p, W, 30), 5);
  assert.equal(currentLevel(p, W, 30), 2);
});

test('descarta datos rotos o de otra versión', () => {
  assert.deepEqual(sanitizeProgress('basura'), emptyProgress());
  assert.deepEqual(sanitizeProgress({ version: 99, levels: {} }), emptyProgress());
  const clean = sanitizeProgress({ version: 1, levels: { 'desayuno:0': { stars: 9, score: -4 }, 'mal': {} } });
  assert.deepEqual(clean.levels, { 'desayuno:0': { stars: 3, score: 0 } });
});

test('guarda y carga con su propia clave', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  const store = createProgressStore(storage);
  const p = recordResult(emptyProgress(), W, 0, { stars: 1, score: 10 }).progress;
  store.save(p);
  assert.ok(mem.has(PROGRESS_KEY));
  assert.deepEqual(store.load(), p);
});

test('sin almacenamiento no falla', () => {
  const store = createProgressStore(null);
  assert.deepEqual(store.load(), emptyProgress());
  assert.equal(store.save(emptyProgress()), false);
});

test('el mapa coloca el nivel 1 abajo', () => {
  const { nodes, height } = mapLayout(30);
  assert.ok(nodes[0].y > nodes[29].y);
  assert.ok(nodes.every((n) => n.x > 0 && n.x < 1 && n.y > 0 && n.y < height));
});

test('Suki se sienta en el lado contrario al siguiente nivel', async () => {
  const { markerSide } = await import('../src/journey/mapLayout.js');
  const nodes = [{ x: 0.5 }, { x: 0.7 }, { x: 0.4 }];
  assert.equal(markerSide(nodes, 0), -1);
  assert.equal(markerSide(nodes, 1), 1);
  assert.equal(markerSide(nodes, 2), -1);
});
