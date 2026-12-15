// Efectos de sonido, cada uno una pequeña receta de síntesis.
// (ac, out, t, opts) → programa el sonido en el instante t.
import { tone, noise } from './synth.js';
import { noteFreq } from './notes.js';

const POP_SCALE = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6'].map(noteFreq);

function arpeggio(ac, out, t, notes, step, opts) {
  notes.forEach((n, i) => tone(ac, out, t + i * step, { type: 'triangle', f0: noteFreq(n), ...opts }));
}

export const SFX = {
  tap: (ac, out, t) => tone(ac, out, t, { type: 'sine', f0: 880, f1: 1320, dur: 0.07, vol: 0.18 }),
  shoot: (ac, out, t) => {
    tone(ac, out, t, { type: 'triangle', f0: 320, f1: 760, dur: 0.12, vol: 0.22 });
    noise(ac, out, t, { dur: 0.06, vol: 0.06, freq: 2500 });
  },
  swap: (ac, out, t) => tone(ac, out, t, { type: 'sine', f0: 660, f1: 990, dur: 0.09, vol: 0.16, curve: 'lin' }),
  stick: (ac, out, t) => tone(ac, out, t, { type: 'sine', f0: 220, f1: 140, dur: 0.1, vol: 0.25 }),
  // Cada bola del grupo suena un poco más aguda: «plip-plip-plip».
  pop: (ac, out, t, { count = 3 } = {}) => {
    for (let i = 0; i < Math.min(count, POP_SCALE.length); i++) {
      const f = POP_SCALE[i];
      tone(ac, out, t + i * 0.045, { type: 'sine', f0: f * 1.5, f1: f, dur: 0.11, vol: 0.2 });
    }
  },
  // Cascada descendente y un «ñam» grave cuantas más bolas caen.
  drop: (ac, out, t, { count = 1 } = {}) => {
    const n = Math.min(8, count);
    for (let i = 0; i < n; i++) tone(ac, out, t + 0.12 + i * 0.05, { type: 'triangle', f0: 1200 - i * 90, f1: 500 - i * 30, dur: 0.12, vol: 0.12 });
    if (count >= 3) tone(ac, out, t + 0.12 + n * 0.05, { type: 'sine', f0: 180, f1: 120, dur: 0.22, vol: 0.3 });
  },
  ceiling: (ac, out, t) => {
    tone(ac, out, t, { type: 'square', f0: 110, f1: 80, dur: 0.25, vol: 0.08 });
    noise(ac, out, t, { dur: 0.2, vol: 0.12, filter: 'lowpass', freq: 600 });
  },
  // Maullido corto: sube y baja con un filtro que imita la «a» de miau.
  kitten: (ac, out, t) => {
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1400, t);
    bp.frequency.linearRampToValueAtTime(900, t + 0.35);
    bp.Q.value = 2;
    bp.connect(out);
    tone(ac, bp, t, { type: 'sawtooth', f0: 600, f1: 900, dur: 0.12, vol: 0.5, curve: 'lin' });
    tone(ac, bp, t + 0.1, { type: 'sawtooth', f0: 900, f1: 520, dur: 0.26, vol: 0.45, curve: 'lin' });
  },
  // Hielo que se rompe: chasquidos agudos de cristal.
  thaw: (ac, out, t) => {
    noise(ac, out, t, { dur: 0.12, vol: 0.18, filter: 'bandpass', freq: 5200, q: 4 });
    tone(ac, out, t + 0.02, { type: 'sine', f0: 2600, f1: 1800, dur: 0.08, vol: 0.1 });
  },
  // Explosión de picante: golpe grave y ruido que se apaga.
  explode: (ac, out, t) => {
    tone(ac, out, t, { type: 'sine', f0: 140, f1: 40, dur: 0.4, vol: 0.5 });
    noise(ac, out, t, { dur: 0.45, vol: 0.35, filter: 'lowpass', freq: 1400 });
  },
  // Azúcar arcoíris: escala brillante muy rápida.
  rainbow: (ac, out, t) => arpeggio(ac, out, t, ['C6', 'D6', 'E6', 'G6', 'A6', 'C7'], 0.035, { dur: 0.15, vol: 0.12 }),
  // Jefe: golpe blando con queja, servir comida y derrota.
  bossHit: (ac, out, t) => {
    tone(ac, out, t, { type: 'sine', f0: 200, f1: 90, dur: 0.25, vol: 0.4 });
    tone(ac, out, t + 0.08, { type: 'square', f0: 520, f1: 300, dur: 0.18, vol: 0.06 });
  },
  bossServe: (ac, out, t) => {
    noise(ac, out, t, { dur: 0.25, vol: 0.12, filter: 'bandpass', freq: 1200, q: 1.5 });
    arpeggio(ac, out, t + 0.1, ['G4', 'E4', 'C4'], 0.08, { dur: 0.15, vol: 0.12 });
  },
  bossDown: (ac, out, t) => {
    tone(ac, out, t, { type: 'sine', f0: 160, f1: 40, dur: 0.6, vol: 0.5 });
    noise(ac, out, t, { dur: 0.6, vol: 0.3, filter: 'lowpass', freq: 900 });
    arpeggio(ac, out, t + 0.35, ['C5', 'E5', 'G5', 'C6', 'E6', 'G6'], 0.07, { dur: 0.35, vol: 0.18 });
  },
  belly: (ac, out, t) => arpeggio(ac, out, t, ['C5', 'E5', 'G5', 'C6', 'E6'], 0.07, { dur: 0.25, vol: 0.2 }),
  win: (ac, out, t) => {
    arpeggio(ac, out, t, ['G4', 'C5', 'E5', 'G5'], 0.11, { dur: 0.3, vol: 0.22 });
    arpeggio(ac, out, t + 0.5, ['C5', 'E5', 'G5', 'C6'], 0, { dur: 0.7, vol: 0.14 });
  },
  lose: (ac, out, t) => arpeggio(ac, out, t, ['E4', 'D#4', 'D4', 'C#4'], 0.2, { dur: 0.3, vol: 0.18 }),
};
