// Limpia un progreso leído del almacenamiento: si algo está roto o es de otra
// versión, se descarta sin romper el juego.
import { PROGRESS_VERSION, MAX_STARS, emptyProgress } from './progress.js';

const KEY_PATTERN = /^[a-z0-9-]+:\d+$/;

function cleanRecord(record) {
  if (!record || typeof record !== 'object') return null;
  const stars = Math.min(MAX_STARS, Math.max(0, Math.floor(Number(record.stars) || 0)));
  const score = Math.max(0, Math.floor(Number(record.score) || 0));
  return stars > 0 ? { stars, score } : null;
}

export function sanitizeProgress(raw) {
  if (!raw || typeof raw !== 'object' || raw.version !== PROGRESS_VERSION) return emptyProgress();
  const progress = emptyProgress();
  for (const [key, value] of Object.entries(raw.levels ?? {})) {
    const record = KEY_PATTERN.test(key) && cleanRecord(value);
    if (record) progress.levels[key] = record;
  }
  return progress;
}
