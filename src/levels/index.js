// Acceso a mundos y niveles. Para añadir un mundo: crear su carpeta en
// worlds/ y sumarlo a WORLDS en el mismo orden que config/worlds.js.
import desayuno from './worlds/desayuno/index.js';
import pasteleria from './worlds/pasteleria/index.js';
import pescaderia from './worlds/pescaderia/index.js';
import heladeria from './worlds/heladeria/index.js';
import pizzeria from './worlds/pizzeria/index.js';
import tapas from './worlds/tapas/index.js';
import dimsum from './worlds/dimsum/index.js';
import tacos from './worlds/tacos/index.js';
import golosinas from './worlds/golosinas/index.js';
import banquete from './worlds/banquete/index.js';
import { parsePattern } from './parse.js';
import { defaultPar } from './par.js';

export const WORLDS = Object.freeze([desayuno, pasteleria, pescaderia, heladeria, pizzeria, tapas, dimsum, tacos, golosinas, banquete]);

export const levelCount = (worldIndex) => WORLDS[worldIndex]?.levels.length ?? 0;

export function getLevel(worldIndex, levelIndex) {
  const world = WORLDS[worldIndex];
  const level = world?.levels[levelIndex];
  if (!level) return null;
  return {
    ...level,
    par: level.par ?? defaultPar(parsePattern(level.pattern)),
    worldId: world.id,
    worldName: world.name,
    worldIndex,
    levelIndex,
    label: `${worldIndex + 1}-${levelIndex + 1}`,
  };
}

export const hasLevel = (worldIndex, levelIndex) => getLevel(worldIndex, levelIndex) !== null;
