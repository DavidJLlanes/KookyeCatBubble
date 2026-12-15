// Contadores que no salen del progreso: partidas jugadas, gatitos alimentados
// y barrigas llenas (lógica pura).
export const emptyStats = () => ({ games: 0, kittens: 0, bellies: 0 });

const count = (value) => (Number.isInteger(value) && value >= 0 ? value : 0);

export function sanitizeStats(raw) {
  const out = emptyStats();
  if (!raw || typeof raw !== 'object') return out;
  for (const key of Object.keys(out)) out[key] = count(raw[key]);
  return out;
}

// Devuelve contadores nuevos (no modifica los anteriores).
export const recordGame = (stats, summary) => ({
  games: stats.games + 1,
  kittens: stats.kittens + count(summary.kittensFed),
  bellies: stats.bellies + (summary.bellyFull ? 1 : 0),
});
