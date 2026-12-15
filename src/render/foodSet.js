// Mundo cuya comida se dibuja ahora. Las bolas en caché llevan el mundo en
// su clave, así que cambiar de mundo no mezcla dibujos.
import { FOODS } from '../config/foods.js';
import { MENUS } from '../config/menus.js';
import { FOOD_ICONS } from './foods/index.js';

let world = 'desayuno';

export const foodWorld = () => world;

export function setFoodWorld(id) {
  if (id) world = id;
}

export function foodIcon(code) {
  const name = MENUS[world]?.[code]?.icon ?? FOODS[code]?.icon;
  return FOOD_ICONS[name];
}
