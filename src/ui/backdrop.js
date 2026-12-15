// Lienzo de fondo a pantalla completa con el escenario del mundo.
// Se anima a 30 fps, o menos en calidad «ahorro» (es decorado) y se pausa si la pestaña
// no se ve.
import { createScenery } from '../render/scenery/scenery.js';
import { themeFor } from '../config/themes.js';
import { viewportHeight } from './viewport.js';
import { backdropMaxDpr, backdropFrameMs } from '../render/quality.js';

export function startBackdrop(canvas, getWorldId) {
  const ctx = canvas.getContext('2d');
  const scenery = createScenery();
  let w = 0;
  let h = 0;
  let dpr = 1;
  let last = 0;
  let painted = null;

  const fit = () => {
    w = window.innerWidth;
    h = viewportHeight();
    dpr = Math.min(window.devicePixelRatio || 1, backdropMaxDpr());
    canvas.width = Math.ceil(w * dpr);
    canvas.height = Math.ceil(h * dpr);
  };

  const frame = (now) => {
    requestAnimationFrame(frame);
    if (now - last < backdropFrameMs() || document.hidden) return;
    last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const theme = themeFor(getWorldId());
    if (theme !== painted) {
      painted = theme;
      // Debajo del lienzo, el color del suelo: si algo asoma, no se nota.
      document.documentElement.style.background = theme.hills.at(-1).bottom;
    }
    scenery.draw(ctx, w, h, dpr, theme, now / 1000);
  };

  fit();
  window.addEventListener('resize', fit);
  requestAnimationFrame(frame);
  return { refit: fit };
}
