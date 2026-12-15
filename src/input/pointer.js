// Ratón y táctil: mover/arrastrar apunta, soltar dispara,
// tocar la bola siguiente la intercambia.
import { LAUNCHER, NEXT_SLOT, RADIUS } from '../config/game.js';
import { angleTo, distance } from './aim.js';

const AIM_ZONE_MARGIN = 10;

const inAimZone = (p) => p.y < LAUNCHER.y - AIM_ZONE_MARGIN;

export function bindPointer(view, { isActive, aimAt, fire, swap }) {
  const { canvas } = view;
  const local = (e) => view.toLogical(e.clientX, e.clientY);

  canvas.addEventListener('pointerdown', (e) => {
    if (!isActive()) return;
    canvas.setPointerCapture(e.pointerId);
    const p = local(e);
    if (inAimZone(p)) aimAt(angleTo(LAUNCHER, p));
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isActive()) return;
    const p = local(e);
    if (inAimZone(p)) aimAt(angleTo(LAUNCHER, p));
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!isActive()) return;
    const p = local(e);
    if (distance(p, NEXT_SLOT) < RADIUS * 1.5) {
      swap();
    } else if (inAimZone(p)) {
      aimAt(angleTo(LAUNCHER, p));
      fire();
    }
  });
}
