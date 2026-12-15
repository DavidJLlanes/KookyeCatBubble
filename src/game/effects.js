// Efectos visuales con estado propio: bolas que estallan y bolas que caen.
import { POP_TIME, GRAVITY, BOARD_HEIGHT, DIAMETER } from '../config/game.js';

export const createEffects = () => ({ pops: [], falls: [] });

export function addPop(effects, x, y, type, delay = 0) {
  effects.pops.push({ x, y, type, t: -delay });
}

export function addFall(effects, x, y, type, vx) {
  effects.falls.push({ x, y, type, vx, vy: -140, spin: vx * 0.02, angle: 0 });
}

export function updateEffects(effects, dt) {
  for (const p of effects.pops) p.t += dt;
  effects.pops = effects.pops.filter((p) => p.t < POP_TIME);
  for (const f of effects.falls) {
    f.vy += GRAVITY * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.angle += f.spin * dt;
  }
  effects.falls = effects.falls.filter((f) => f.y < BOARD_HEIGHT + DIAMETER);
}

export const effectsBusy = (effects) => effects.pops.length > 0 || effects.falls.length > 0;
