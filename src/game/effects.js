// Efectos visuales con estado propio: bolas que estallan, bolas que caen,
// partículas, textos flotantes y sacudida de pantalla.
import { POP_TIME, GRAVITY, BOARD_HEIGHT, DIAMETER } from '../config/game.js';

export const TEXT_TIME = 1.1;
const PARTICLE_GRAVITY = 520;
const SHAKE_DECAY = 6;

export const DINER_TIME = 1.2;

export const createEffects = () => ({ pops: [], falls: [], particles: [], texts: [], diners: [], shake: 0 });

export function addPop(effects, x, y, type, delay = 0) {
  effects.pops.push({ x, y, type, t: -delay });
}

// Gatito que ya ha comido: sale de su burbuja y sube feliz.
export function addDiner(effects, x, y, type, delay = 0) {
  effects.diners.push({ x, y, type, t: -delay });
}

// Explosión de picante: llamarada naranja además del estallido.
export function addBlast(effects, x, y, type, rng) {
  addBurst(effects, x, y, 'h', rng, 5);
  effects.shake = Math.max(effects.shake, 5);
}

// Helado que se rompe: esquirlas de hielo.
export function addThaw(effects, x, y, type, rng) {
  addBurst(effects, x, y, 'ice', rng, 8);
}

export function addFall(effects, x, y, type, vx) {
  effects.falls.push({ x, y, type, vx, vy: -140, spin: vx * 0.02, angle: 0 });
}

// Estallido de migas y destellos del color de la comida.
export function addBurst(effects, x, y, type, rng, count = 7) {
  for (let i = 0; i < count; i++) {
    const angle = rng() * Math.PI * 2;
    const speed = 60 + rng() * 140;
    effects.particles.push({
      x, y, type,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 60,
      size: 1.5 + rng() * 3,
      life: 0.45 + rng() * 0.35,
      t: 0,
      spark: rng() < 0.35,
    });
  }
}

export function addText(effects, x, y, text, size = 1) {
  effects.texts.push({ x, y, text, size, t: 0 });
}

export function addShake(effects, amount) {
  effects.shake = Math.max(effects.shake, amount);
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
  for (const p of effects.particles) {
    p.t += dt;
    p.vy += PARTICLE_GRAVITY * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }
  effects.particles = effects.particles.filter((p) => p.t < p.life);
  for (const d of effects.diners) d.t += dt;
  effects.diners = effects.diners.filter((d) => d.t < DINER_TIME);
  for (const t of effects.texts) t.t += dt;
  effects.texts = effects.texts.filter((t) => t.t < TEXT_TIME);
  effects.shake = Math.max(0, effects.shake - SHAKE_DECAY * dt * Math.max(effects.shake, 1));
}

export const effectsBusy = (effects) =>
  effects.pops.length > 0 || effects.falls.length > 0 || effects.diners.length > 0;
