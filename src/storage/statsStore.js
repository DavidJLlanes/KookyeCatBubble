// Guarda los contadores de los logros (partidas, gatitos, barrigas llenas).
import { createJsonStore } from './jsonStore.js';
import { sanitizeStats } from '../achievements/stats.js';

export const STATS_KEY = 'suki-bubbles:stats';

export function createStatsStore(storage) {
  const store = createJsonStore(storage);
  return {
    load: () => sanitizeStats(store.read(STATS_KEY)),
    save: (stats) => store.write(STATS_KEY, stats),
  };
}
