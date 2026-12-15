// Iconos del Mundo 10 «Banquete final» (se suman a FOOD_ICONS en index.js).
import { drawLobster } from './lobster.js';
import { drawPaella } from './paella.js';
import { drawTurkey } from './turkey.js';
import { drawBluePie } from './bluepie.js';
import { drawSalad } from './salad.js';
import { drawGoblet } from './goblet.js';

export const FEAST_ICONS = {
  lobster: drawLobster,
  paella: drawPaella,
  turkey: drawTurkey,
  bluepie: drawBluePie,
  salad: drawSalad,
  goblet: drawGoblet,
};
