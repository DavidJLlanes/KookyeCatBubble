// Acceso a mundos y niveles. Para añadir un mundo: crear su archivo en
// worlds/ y sumarlo a WORLDS en el mismo orden que config/worlds.js.
import desayuno from './worlds/desayuno.js';

export const WORLDS = Object.freeze([desayuno]);

export function getLevel(worldIndex, levelIndex) {
  const world = WORLDS[worldIndex];
  const level = world?.levels[levelIndex];
  if (!level) return null;
  return {
    ...level,
    worldId: world.id,
    worldName: world.name,
    worldIndex,
    levelIndex,
    label: `${worldIndex + 1}-${levelIndex + 1}`,
  };
}

export const hasLevel = (worldIndex, levelIndex) => getLevel(worldIndex, levelIndex) !== null;
