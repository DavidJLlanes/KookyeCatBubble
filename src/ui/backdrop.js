// Lienzo de fondo a pantalla completa con el escenario del mundo.
// Se anima a 30 fps (es decorado: no necesita más) y se pausa si la pestaña
// no se ve.
import { createScenery } from '../render/scenery/scenery.js';
import { themeFor } from '../config/themes.js';

const FRAME_MS = 1000 / 30;
const MAX_DPR = 1.5;

export function startBackdrop(canvas, getWorldId) {
  const ctx = canvas.getContext('2d');
  const scenery = createScenery();
  let w = 0;
  let h = 0;
  let dpr = 1;
  let last = 0;

  const fit = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.ceil(w * dpr);
    canvas.height = Math.ceil(h * dpr);
  };

  const frame = (now) => {
    requestAnimationFrame(frame);
    if (now - last < FRAME_MS || document.hidden) return;
    last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scenery.draw(ctx, w, h, dpr, themeFor(getWorldId()), now / 1000);
  };

  fit();
  window.addEventListener('resize', fit);
  requestAnimationFrame(frame);
}
