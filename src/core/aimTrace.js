// Trayectoria prevista para la guía de puntería: puntos de rebote y final.
import { SHOT_SUBSTEP } from '../config/game.js';
import { createShot, stepShot } from './shot.js';
import { findContact } from './collision.js';

export function traceAim(board, offsetY, origin, angle, maxLength) {
  const probe = createShot(origin, angle, null);
  const points = [{ x: probe.x, y: probe.y }];
  let travelled = 0;
  while (travelled < maxLength) {
    const bounced = stepShot(probe, SHOT_SUBSTEP);
    travelled += SHOT_SUBSTEP;
    if (bounced) points.push({ x: probe.x, y: probe.y });
    if (findContact(board, probe.x, probe.y, offsetY)) break;
  }
  points.push({ x: probe.x, y: probe.y });
  return points;
}
