import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS, levelCount } from '../src/levels/index.js';
import { WORLDS_META } from '../src/config/worlds.js';
import { MENUS } from '../src/config/menus.js';
import { FOOD_CODES } from '../src/config/foods.js';
import { THEMES } from '../src/config/themes.js';
import { BOSSES } from '../src/config/bosses.js';
import { isWorldUnlocked, currentWorld, nextPosition, maxJourneyStars } from '../src/journey/worlds.js';

const cleared = (ids) => ({ levels: Object.fromEntries(ids.map((k) => [k, { stars: 1, score: 1 }])) });

test('cada mundo jugable tiene 30 niveles, escenario y jefe al final', () => {
  WORLDS.forEach((world, i) => {
    assert.equal(WORLDS_META[i].id, world.id);
    assert.ok(WORLDS_META[i].available, world.id);
    assert.equal(levelCount(i), 30, world.id);
    assert.ok(THEMES[world.id], world.id);
    assert.ok(BOSSES[world.levels[29].boss], world.id);
  });
});

test('cada menú da dibujo a todas las comidas', () => {
  for (const menu of Object.values(MENUS)) assert.deepEqual(Object.keys(menu).sort(), [...FOOD_CODES].sort());
});

test('el Mundo 2 se abre al completar el 1-30', () => {
  assert.ok(isWorldUnlocked({ levels: {} }, 0));
  assert.ok(!isWorldUnlocked({ levels: {} }, 1));
  assert.ok(!isWorldUnlocked(cleared(['desayuno:28']), 1));
  assert.ok(isWorldUnlocked(cleared(['desayuno:29']), 1));
  assert.equal(currentWorld({ levels: {} }), 0);
  assert.equal(currentWorld(cleared(['desayuno:29'])), 1);
  assert.ok(!isWorldUnlocked({ levels: {} }, 99));
});

test('tras el último nivel de un mundo viene el primero del siguiente', () => {
  assert.deepEqual(nextPosition(0, 3), { world: 0, level: 4 });
  assert.deepEqual(nextPosition(0, 29), { world: 1, level: 0 });
  assert.equal(nextPosition(WORLDS.length - 1, 29), null);
  assert.equal(maxJourneyStars(), WORLDS.length * 90);
});
