// Ajustes del jugador (de momento, música y efectos encendidos o no).
import { createJsonStore } from './jsonStore.js';

export const SETTINGS_KEY = 'suki-bubbles:settings';
export const DEFAULT_SETTINGS = Object.freeze({ music: true, sfx: true });

export function sanitizeSettings(raw) {
  const out = { ...DEFAULT_SETTINGS };
  if (raw && typeof raw === 'object') {
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      if (typeof raw[key] === 'boolean') out[key] = raw[key];
    }
  }
  return out;
}

export function createSettingsStore(storage) {
  const store = createJsonStore(storage);
  return {
    load: () => sanitizeSettings(store.read(SETTINGS_KEY)),
    save: (settings) => store.write(SETTINGS_KEY, settings),
  };
}
