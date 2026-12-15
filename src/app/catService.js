// Gato elegido: se guarda y solo se usa si sigue desbloqueado.
import { CATS } from '../config/cats.js';
import { totalStars, usableCat, isCatUnlocked } from '../journey/cats.js';

export function createCatService({ store, getProgress }) {
  let chosen = store.load();
  const stars = () => totalStars(getProgress());
  return {
    get id() {
      return usableCat(chosen, stars());
    },
    get palette() {
      return CATS[this.id];
    },
    stars,
    choose(id) {
      if (!isCatUnlocked(id, stars())) return false;
      chosen = id;
      store.save(id);
      return true;
    },
  };
}
