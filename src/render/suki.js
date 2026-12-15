// El gato elegido junto al aparato: mira hacia donde apuntas y reacciona a la partida.
import { SUKI_SLOT } from '../config/game.js';
import { CATS, DEFAULT_CAT } from '../config/cats.js';
import { drawCat } from './cat/drawCat.js';

export function drawSuki(ctx, state, time, catId) {
  drawCat(ctx, {
    x: SUKI_SLOT.x,
    y: SUKI_SLOT.y,
    size: SUKI_SLOT.size,
    palette: CATS[catId] ?? CATS[DEFAULT_CAT],
    mood: state.mood.name,
    look: { x: Math.cos(state.aim), y: -Math.sin(state.aim) * 0.8 },
    time,
  });
}
