// Bucle con paso fijo de simulación y dibujo a la frecuencia de pantalla.
import { FIXED_DT, MAX_FRAME_DT } from '../config/game.js';

export function createLoop({ step, draw }) {
  let running = false;
  let last = 0;
  let acc = 0;
  let raf = 0;

  const frame = (now) => {
    if (!running) return;
    acc += Math.min((now - last) / 1000, MAX_FRAME_DT);
    last = now;
    while (acc >= FIXED_DT) {
      step(FIXED_DT);
      acc -= FIXED_DT;
    }
    draw(now / 1000);
    raf = requestAnimationFrame(frame);
  };

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      acc = 0;
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}
