// Estado de cada logro y cuáles se acaban de ganar (lógica pura).
import { ACHIEVEMENTS } from '../config/achievements.js';

export function achievementList(context) {
  return ACHIEVEMENTS.map((a) => {
    const value = Math.min(context[a.stat] ?? 0, a.goal);
    return { ...a, value, earned: value >= a.goal };
  });
}

export const earnedCount = (context) => achievementList(context).filter((a) => a.earned).length;

// Logros que no estaban con `before` y sí con `after`.
export function newlyEarned(before, after) {
  const had = new Set(achievementList(before).filter((a) => a.earned).map((a) => a.id));
  return achievementList(after).filter((a) => a.earned && !had.has(a.id));
}
