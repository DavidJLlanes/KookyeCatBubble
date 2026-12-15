// Orden de dibujo de la partida. Solo lee el estado.
import { drawPlayfield } from './playfield.js';
import { drawBoard } from './board.js';
import { drawAimGuide } from './aimGuide.js';
import { drawEffects } from './effects.js';
import { drawLauncher, drawShot } from './launcher.js';
import { drawNext } from './next.js';
import { drawSuki } from './suki.js';

export function drawScene(view, state, time) {
  const { ctx, pixelRatio } = view;
  view.begin();
  drawPlayfield(ctx, state, time);
  drawBoard(ctx, state, pixelRatio);
  if (state.status === 'playing' && !state.shot) drawAimGuide(ctx, state, time);
  drawLauncher(ctx, state, pixelRatio);
  drawNext(ctx, state, pixelRatio);
  drawSuki(ctx, state, time);
  drawShot(ctx, state, pixelRatio);
  drawEffects(ctx, state.effects, pixelRatio);
}
