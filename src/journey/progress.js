// Progreso del Viaje (lógica pura, sin DOM). Se guarda el mejor resultado
// de cada nivel; un nivel se desbloquea al completar el anterior.
export const PROGRESS_VERSION = 1;
export const MAX_STARS = 3;

export const emptyProgress = () => ({ version: PROGRESS_VERSION, levels: {} });

export const levelKey = (worldId, index) => `${worldId}:${index}`;

export const getRecord = (progress, worldId, index) => progress.levels[levelKey(worldId, index)] ?? null;

export const isCompleted = (progress, worldId, index) => (getRecord(progress, worldId, index)?.stars ?? 0) > 0;

export const isUnlocked = (progress, worldId, index) => index === 0 || isCompleted(progress, worldId, index - 1);

// Devuelve un progreso nuevo (no modifica el original) y qué se ha mejorado.
export function recordResult(progress, worldId, index, { stars, score }) {
  const previous = getRecord(progress, worldId, index);
  if (stars <= 0) return { progress, improved: { stars: false, score: false } };
  const improved = {
    stars: stars > (previous?.stars ?? 0),
    score: score > (previous?.score ?? 0),
  };
  if (!improved.stars && !improved.score) return { progress, improved };
  const record = {
    stars: Math.max(stars, previous?.stars ?? 0),
    score: Math.max(score, previous?.score ?? 0),
  };
  const levels = { ...progress.levels, [levelKey(worldId, index)]: record };
  return { progress: { ...progress, levels }, improved };
}

export function worldStars(progress, worldId, count) {
  let total = 0;
  for (let i = 0; i < count; i++) total += getRecord(progress, worldId, i)?.stars ?? 0;
  return total;
}

// Primer nivel sin completar (o el último si están todos).
export function currentLevel(progress, worldId, count) {
  for (let i = 0; i < count; i++) {
    if (!isCompleted(progress, worldId, i)) return i;
  }
  return count - 1;
}
