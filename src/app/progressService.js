// Progreso en memoria + guardado. Registra cada nivel terminado.
import { recordResult, isCompleted } from '../journey/progress.js';
import { totalStars, newlyUnlocked } from '../journey/cats.js';

export function createProgressService(store) {
  let progress = store.load();
  return {
    get progress() {
      return progress;
    },
    // Devuelve { firstClear, stars, score, newCats } para celebrar en el resultado.
    complete(summary) {
      const firstClear = summary.won && !isCompleted(progress, summary.worldId, summary.level);
      const before = totalStars(progress);
      const result = recordResult(progress, summary.worldId, summary.level, summary);
      if (result.progress !== progress) {
        progress = result.progress;
        store.save(progress);
      }
      const newCats = newlyUnlocked(before, totalStars(progress));
      return { firstClear, ...result.improved, newCats };
    },
  };
}
