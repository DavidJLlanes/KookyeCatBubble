// Mundos del Viaje (lógica pura): un mundo se abre al completar el último
// nivel del anterior.
import { WORLDS, levelCount } from '../levels/index.js';
import { isCompleted, isUnlocked, MAX_STARS } from './progress.js';

export const worldCount = () => WORLDS.length;

export function isWorldUnlocked(progress, worldIndex) {
  if (worldIndex <= 0) return worldIndex === 0;
  const previous = WORLDS[worldIndex - 1];
  if (!previous || !WORLDS[worldIndex]) return false;
  return isCompleted(progress, previous.id, levelCount(worldIndex - 1) - 1);
}

// Mundo en el que toca jugar: el último abierto.
export function currentWorld(progress) {
  let index = 0;
  while (index + 1 < WORLDS.length && isWorldUnlocked(progress, index + 1)) index++;
  return index;
}

export function maxJourneyStars() {
  return WORLDS.reduce((sum, _, i) => sum + levelCount(i) * MAX_STARS, 0);
}

// Siguiente nivel tras (world, level): el siguiente del mundo o el primero
// del mundo siguiente. null si es el final del Viaje.
export function nextPosition(world, level) {
  if (level + 1 < levelCount(world)) return { world, level: level + 1 };
  if (world + 1 < WORLDS.length) return { world: world + 1, level: 0 };
  return null;
}

// ¿Puede jugarse ya este nivel en el Viaje? (Un reto puede llevar a uno que
// aún no: se juega, pero no cuenta para el progreso.)
export const isLevelPlayable = (progress, world, level) =>
  isWorldUnlocked(progress, world) && isUnlocked(progress, WORLDS[world].id, level);
