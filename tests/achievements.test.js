import test from 'node:test';
import assert from 'node:assert/strict';
import { achievementContext } from '../src/achievements/context.js';
import { achievementList, newlyEarned } from '../src/achievements/evaluate.js';
import { recordGame, sanitizeStats, emptyStats } from '../src/achievements/stats.js';
import { WORLDS, levelCount } from '../src/levels/index.js';

const progressWith = (entries) => ({ version: 1, levels: Object.fromEntries(entries) });

test('contadores rotos vuelven a cero y cada partida suma', () => {
  assert.deepEqual(sanitizeStats({ games: -3, kittens: 'x', bellies: 2 }), { games: 0, kittens: 0, bellies: 2 });
  const after = recordGame(emptyStats(), { kittensFed: 3, bellyFull: true });
  assert.deepEqual(after, { games: 1, kittens: 3, bellies: 1 });
});

test('el primer nivel superado da «Primer bocado»', () => {
  const before = achievementContext(progressWith([]), emptyStats());
  const after = achievementContext(progressWith([['desayuno:0', { stars: 2, score: 10 }]]), emptyStats());
  assert.deepEqual(newlyEarned(before, after).map((a) => a.id), ['first-win']);
});

test('vencer al jefe y completar un mundo con 3 estrellas cuenta', () => {
  const id = WORLDS[0].id;
  const entries = Array.from({ length: levelCount(0) }, (_, i) => [`${id}:${i}`, { stars: 3, score: 1 }]);
  const ctx = achievementContext(progressWith(entries), emptyStats());
  assert.equal(ctx.bosses, 1);
  assert.equal(ctx.perfectWorlds, 1);
  const earned = achievementList(ctx).filter((a) => a.earned).map((a) => a.id);
  assert.ok(earned.includes('boss-1') && earned.includes('perfect-world') && earned.includes('three-stars'));
});

test('el avance de un logro no pasa de su meta', () => {
  const ctx = achievementContext(progressWith([]), { games: 500, kittens: 0, bellies: 0 });
  const games = achievementList(ctx).find((a) => a.id === 'games-100');
  assert.equal(games.value, 100);
  assert.ok(games.earned);
});

import { encodeChallenge, parseChallenge, challengeOutcome } from '../src/journey/challenge.js';
import { isLevelPlayable } from '../src/journey/worlds.js';

test('un reto va y vuelve por el enlace y rechaza enlaces raros', () => {
  const link = encodeChallenge({ world: 2, level: 11, score: 12340 });
  assert.equal(link, 'reto=3-12-12340');
  assert.deepEqual(parseChallenge(`#${link}`), { world: 2, level: 11, score: 12340 });
  for (const bad of ['', '#reto=99-1-100', '#reto=1-31-100', '#reto=1-1-0', '#reto=1-1-abc', '#otra=1-1-5']) {
    assert.equal(parseChallenge(bad), null, bad);
  }
});

test('el reto se supera solo ganando con más puntos', () => {
  const challenge = { world: 0, level: 4, score: 1000 };
  assert.deepEqual(challengeOutcome(challenge, { world: 0, level: 4, won: true, score: 1200 }), { beaten: true, missing: 0, target: 1000 });
  assert.equal(challengeOutcome(challenge, { world: 0, level: 4, won: true, score: 900 }).missing, 101);
  assert.equal(challengeOutcome(challenge, { world: 0, level: 5, won: true, score: 5000 }), null);
});

test('un nivel bloqueado no se puede jugar en el Viaje', () => {
  const empty = { version: 1, levels: {} };
  assert.ok(isLevelPlayable(empty, 0, 0));
  assert.ok(!isLevelPlayable(empty, 0, 5));
  assert.ok(!isLevelPlayable(empty, 3, 0));
});
