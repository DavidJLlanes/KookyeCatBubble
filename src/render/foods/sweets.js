// Iconos del Mundo 9 «Golosinas» (se suman a FOOD_ICONS en index.js).
import { drawGummyHeart } from './gummyheart.js';
import { drawCandy } from './candy.js';
import { drawGummyBear } from './gummybear.js';
import { drawLollipop } from './lollipop.js';
import { drawGummyWorm } from './gummyworm.js';
import { drawBonbon } from './bonbon.js';

export const SWEET_ICONS = {
  gummyheart: drawGummyHeart,
  candy: drawCandy,
  gummybear: drawGummyBear,
  lollipop: drawLollipop,
  gummyworm: drawGummyWorm,
  bonbon: drawBonbon,
};
