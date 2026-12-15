// Logros en marcha: suma cada partida a los contadores y dice qué logros se
// acaban de ganar comparando antes y después.
import { achievementContext } from '../achievements/context.js';
import { achievementList, newlyEarned } from '../achievements/evaluate.js';
import { recordGame } from '../achievements/stats.js';

export function createAchievementService({ store, getProgress }) {
  let stats = store.load();
  const context = () => achievementContext(getProgress(), stats);

  return {
    list: () => achievementList(context()),
    // Llamar con el progreso de antes (ya se habrá guardado el nuevo).
    complete(summary, progressBefore) {
      const before = achievementContext(progressBefore, stats);
      stats = recordGame(stats, summary);
      store.save(stats);
      return newlyEarned(before, context());
    },
  };
}
