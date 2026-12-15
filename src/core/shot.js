// Disparo: avanza en línea recta y rebota en las paredes laterales.
import { RADIUS, BOARD_WIDTH, SHOT_SUBSTEP } from '../config/game.js';
import { findContact } from './collision.js';

export function createShot(origin, angle, type) {
  return { x: origin.x, y: origin.y, dx: Math.cos(angle), dy: -Math.sin(angle), type };
}

export function stepShot(shot, distance) {
  shot.x += shot.dx * distance;
  shot.y += shot.dy * distance;
  const minX = RADIUS;
  const maxX = BOARD_WIDTH - RADIUS;
  if (shot.x < minX) {
    shot.x = 2 * minX - shot.x;
    shot.dx = Math.abs(shot.dx);
    return true;
  }
  if (shot.x > maxX) {
    shot.x = 2 * maxX - shot.x;
    shot.dx = -Math.abs(shot.dx);
    return true;
  }
  return false;
}

// Avanza `distance` en pasos pequeños; devuelve el contacto o null.
export function advanceShot(shot, distance, board, offsetY) {
  let remaining = distance;
  while (remaining > 0) {
    const step = Math.min(SHOT_SUBSTEP, remaining);
    stepShot(shot, step);
    remaining -= step;
    const contact = findContact(board, shot.x, shot.y, offsetY);
    if (contact) return contact;
  }
  return null;
}
