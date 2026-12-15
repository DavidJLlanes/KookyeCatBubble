// Retrato de un gato para su tarjeta. Si está bloqueado, se ve en silueta.
import { drawCat } from '../../render/cat/drawCat.js';

const W = 120;
const H = 120;
const SILHOUETTE = '#5b4a6e';

export function drawCatPortrait(canvas, palette, locked) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  drawCat(ctx, {
    x: W / 2 - 5,
    y: H - 4,
    size: 88,
    palette,
    mood: locked ? 'idle' : 'happy',
    look: { x: 0, y: -0.2 },
    time: 0.4,
  });
  if (!locked) return;
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = SILHOUETTE;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
}
