// Suki asomando sobre la tarjeta de resultado: feliz si ganas, «ups» si no.
// El tamaño deja margen para las orejas y el saltito de alegría.
import { CATS, DEFAULT_CAT } from '../config/cats.js';
import { drawCat } from '../render/cat/drawCat.js';

const W = 150;
const H = 140;

export function drawResultCat(canvas, won) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  drawCat(ctx, {
    x: W / 2 - 6,
    y: H - 4,
    size: 116,
    palette: CATS[DEFAULT_CAT],
    mood: won ? 'happy' : 'oops',
    look: { x: 0, y: won ? -0.4 : 0.6 },
    time: 0.4,
  });
}
