// Ajustes del jugador: música, efectos y calidad gráfica.
import { createJsonStore } from './jsonStore.js';

export const SETTINGS_KEY = 'suki-bubbles:settings';
export const QUALITY_LEVELS = Object.freeze(['alta', 'ahorro']);
export const DEFAULT_SETTINGS = Object.freeze({ music: true, sfx: true, quality: 'alta' });

export function sanitizeSettings(raw) {
  const out = { ...DEFAULT_SETTINGS };
  if (!raw || typeof raw !== 'object') return out;
  for (const key of ['music', 'sfx']) {
    if (typeof raw[key] === 'boolean') out[key] = raw[key];
  }
  if (QUALITY_LEVELS.includes(raw.quality)) out.quality = raw.quality;
  return out;
}

export function createSettingsStore(storage) {
  const store = createJsonStore(storage);
  return {
    load: () => sanitizeSettings(store.read(SETTINGS_KEY)),
    save: (settings) => store.write(SETTINGS_KEY, sanitizeSettings(settings)),
  };
}
