// Piezas básicas de síntesis con Web Audio: un tono con envolvente y un
// golpe de ruido filtrado. Todo el sonido del juego sale de aquí.
export function tone(ac, out, t, { type = 'sine', f0, f1 = f0, dur = 0.15, vol = 0.3, attack = 0.005, curve = 'exp' }) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) {
    if (curve === 'exp') osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    else osc.frequency.linearRampToValueAtTime(f1, t + dur);
  }
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

let noiseBuffer = null;

function getNoise(ac) {
  if (!noiseBuffer || noiseBuffer.sampleRate !== ac.sampleRate) {
    noiseBuffer = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

export function noise(ac, out, t, { dur = 0.08, vol = 0.2, filter = 'highpass', freq = 4000, q = 0.7 }) {
  const src = ac.createBufferSource();
  const biquad = ac.createBiquadFilter();
  const gain = ac.createGain();
  src.buffer = getNoise(ac);
  biquad.type = filter;
  biquad.frequency.setValueAtTime(freq, t);
  biquad.Q.value = q;
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(biquad).connect(gain).connect(out);
  src.start(t);
  src.stop(t + dur + 0.02);
}
