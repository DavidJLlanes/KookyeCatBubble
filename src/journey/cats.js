// Gatos desbloqueables (lógica pura): cada gato pide un mínimo de estrellas
// sumadas en todo el Viaje.
import { CATS, CAT_UNLOCKS, DEFAULT_CAT } from '../config/cats.js';

const NEEDED = new Map(CAT_UNLOCKS);

export const CAT_ORDER = Object.freeze(CAT_UNLOCKS.map(([id]) => id));

export function totalStars(progress) {
  let total = 0;
  for (const record of Object.values(progress?.levels ?? {})) total += record?.stars ?? 0;
  return total;
}

export const starsNeeded = (id) => NEEDED.get(id) ?? Infinity;

export const isCatUnlocked = (id, stars) => id in CATS && stars >= starsNeeded(id);

export const unlockedCats = (stars) => CAT_ORDER.filter((id) => isCatUnlocked(id, stars));

// Gatos que se desbloquean al pasar de `before` a `after` estrellas.
export const newlyUnlocked = (before, after) =>
  CAT_ORDER.filter((id) => !isCatUnlocked(id, before) && isCatUnlocked(id, after));

// Siguiente gato por desbloquear, o null si ya están todos.
export function nextCat(stars) {
  const id = CAT_ORDER.find((cat) => !isCatUnlocked(cat, stars));
  return id ? { id, needed: starsNeeded(id) } : null;
}

// El gato elegido solo vale si existe y está desbloqueado.
export const usableCat = (id, stars) => (isCatUnlocked(id, stars) ? id : DEFAULT_CAT);
