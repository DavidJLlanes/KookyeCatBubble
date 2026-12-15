// Guarda y carga el progreso del Viaje. Clave propia del juego para no
// mezclarse con otros proyectos del mismo dominio.
import { createJsonStore } from './jsonStore.js';
import { sanitizeProgress } from '../journey/sanitize.js';

export const PROGRESS_KEY = 'suki-bubbles:progress';

export function createProgressStore(storage) {
  const store = createJsonStore(storage);
  return {
    load: () => sanitizeProgress(store.read(PROGRESS_KEY)),
    save: (progress) => store.write(PROGRESS_KEY, progress),
  };
}
