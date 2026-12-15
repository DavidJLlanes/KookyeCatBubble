// Nombres de nota («C4», «F#5», «Bb3») → frecuencia en Hz.
const SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function noteFreq(name) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  if (!m) throw new Error(`Nota no válida: ${name}`);
  const accidental = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  const midi = (Number(m[3]) + 1) * 12 + SEMITONES[m[1]] + accidental;
  return 440 * 2 ** ((midi - 69) / 12);
}

// «E5 . G5 -» → pasos: nota, silencio (.) o nota sostenida (-).
export function parseLine(line) {
  return line.trim().split(/\s+/).map((tok) => (tok === '.' ? null : tok === '-' ? '-' : noteFreq(tok)));
}
