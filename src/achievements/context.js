// Datos con los que se miden los logros, sacados del progreso del Viaje y
// de los contadores (lógica pura).
import { WORLDS, levelCount } from '../levels/index.js';
import { getRecord, isCompleted, MAX_STARS } from '../journey/progress.js';
import { totalStars, unlockedCats } from '../journey/cats.js';

export function achievementContext(progress, stats) {
  const records = Object.values(progress?.levels ?? {});
  let bosses = 0;
  let perfectWorlds = 0;
  WORLDS.forEach((world, w) => {
    const count = levelCount(w);
    if (isCompleted(progress, world.id, count - 1)) bosses++;
    let perfect = true;
    for (let i = 0; i < count && perfect; i++) perfect = (getRecord(progress, world.id, i)?.stars ?? 0) >= MAX_STARS;
    if (perfect) perfectWorlds++;
  });
  const stars = totalStars(progress);
  return {
    wins: records.filter((r) => (r?.stars ?? 0) > 0).length,
    threeStars: records.filter((r) => (r?.stars ?? 0) >= MAX_STARS).length,
    stars,
    bosses,
    perfectWorlds,
    cats: unlockedCats(stars).length,
    games: stats.games,
    kittens: stats.kittens,
    bellies: stats.bellies,
  };
}
