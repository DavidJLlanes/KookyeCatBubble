// Escenario completo del mundo. El cielo y las colinas se pintan una vez por
// tamaño; en cada fotograma solo se mueven el sol y las nubes.
import { drawSky, drawSun } from './sky.js';
import { drawClouds } from './clouds.js';
import { drawHills } from './hills.js';

function layer(w, h, dpr, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w * dpr);
  canvas.height = Math.ceil(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  paint(ctx);
  return canvas;
}

export function createScenery() {
  let cache = null;

  function ensure(w, h, dpr, theme) {
    if (cache && cache.w === w && cache.h === h && cache.dpr === dpr && cache.theme === theme) return cache;
    cache = {
      w, h, dpr, theme,
      sky: layer(w, h, dpr, (c) => drawSky(c, w, h, theme)),
      hills: layer(w, h, dpr, (c) => drawHills(c, w, h, theme)),
    };
    return cache;
  }

  return {
    draw(ctx, w, h, dpr, theme, time) {
      const c = ensure(w, h, dpr, theme);
      ctx.drawImage(c.sky, 0, 0, w, h);
      drawSun(ctx, w, h, theme, time);
      drawClouds(ctx, w, h, theme, time);
      ctx.drawImage(c.hills, 0, 0, w, h);
    },
  };
}
