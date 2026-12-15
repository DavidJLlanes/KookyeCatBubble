// Orden de dibujo de la partida. Solo lee el estado.
import { drawPlayfield } from './playfield.js';
import { drawBoard } from './board.js';
import { drawAimGuide } from './aimGuide.js';
import { drawEffects, drawFloatingTexts, shakeOffset } from './effects.js';
import { drawLauncher, drawShot } from './launcher.js';
import { drawNext } from './next.js';
import { drawSuki } from './suki.js';
import { drawBelly } from './belly.js';
import { drawBoss } from './boss/index.js';

export function drawScene(view, state, time) {
  const { ctx, pixelRatio } = view;
  view.begin();
  const shake = shakeOffset(state.effects, time);
  ctx.save();
  ctx.translate(shake.x, shake.y);
  drawPlayfield(ctx, state, time, pixelRatio, view.height);
  drawBoard(ctx, state, pixelRatio);
  drawBoss(ctx, state, time);
  if (state.status === 'playing' && !state.shot) drawAimGuide(ctx, state, time);
  drawLauncher(ctx, state, pixelRatio, time);
  drawNext(ctx, state, pixelRatio, time);
  drawSuki(ctx, state, time, state.catId);
  drawBelly(ctx, state, time);
  drawShot(ctx, state, pixelRatio);
  drawEffects(ctx, state.effects, pixelRatio);
  ctx.restore();
  drawFloatingTexts(ctx, state.effects);
}
