// Guarda qué gato ha elegido el jugador. Un valor raro vuelve a Suki.
import { createJsonStore } from './jsonStore.js';
import { CATS, DEFAULT_CAT } from '../config/cats.js';

export const CAT_KEY = 'suki-bubbles:cat';

export const sanitizeCat = (raw) => (typeof raw === 'string' && Object.hasOwn(CATS, raw) ? raw : DEFAULT_CAT);

export function createCatStore(storage) {
  const store = createJsonStore(storage);
  return {
    load: () => sanitizeCat(store.read(CAT_KEY)),
    save: (id) => store.write(CAT_KEY, id),
  };
}
