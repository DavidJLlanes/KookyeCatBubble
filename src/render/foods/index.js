// Registro de iconos de comida: nombre del icono (config/foods.js) → función.
// Cada función dibuja centrada en (0, 0) con "radio" s.
import { drawStrawberry } from './strawberry.js';
import { drawEgg } from './egg.js';
import { drawToast } from './toast.js';
import { drawBlueberry } from './blueberry.js';
import { drawKiwi } from './kiwi.js';
import { drawGrapes } from './grapes.js';

export const FOOD_ICONS = Object.freeze({
  strawberry: drawStrawberry,
  egg: drawEgg,
  toast: drawToast,
  blueberry: drawBlueberry,
  kiwi: drawKiwi,
  grapes: drawGrapes,
});
