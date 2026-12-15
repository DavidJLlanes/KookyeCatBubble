// Secuenciador de música: programa notas un poco por adelantado con el
// reloj de Web Audio, así el ritmo no depende de los fotogramas.
import { TRACKS } from './tracks.js';
import { parseLine } from './notes.js';
import { tone, noise } from './synth.js';

const LOOKAHEAD = 0.15;
const TICK_MS = 40;

function compile(track) {
  const lead = track.lead.flatMap(parseLine);
  const bass = track.bass.flatMap(parseLine);
  return { step: 60 / track.bpm / 2, lead, bass, length: lead.length };
}

// Duración de una nota: hasta el siguiente paso que no sea «-».
function holdSteps(line, i) {
  let n = 1;
  while (line[(i + n) % line.length] === '-' && n < 8) n++;
  return n;
}

function playStep(ac, out, song, i, t) {
  const lead = song.lead[i];
  if (typeof lead === 'number') {
    const dur = holdSteps(song.lead, i) * song.step * 0.95;
    tone(ac, out, t, { type: 'triangle', f0: lead, dur, vol: 0.16, attack: 0.01 });
    tone(ac, out, t, { type: 'sine', f0: lead * 2, dur: dur * 0.6, vol: 0.04 });
  }
  const bass = song.bass[i];
  if (typeof bass === 'number') tone(ac, out, t, { type: 'sine', f0: bass, dur: song.step * 1.8, vol: 0.22, attack: 0.01 });
  if (i % 2 === 1) noise(ac, out, t, { dur: 0.03, vol: 0.025, freq: 7000 });
}

export function createMusic(ac, out) {
  let song = null;
  let name = null;
  let index = 0;
  let nextTime = 0;
  let timer = 0;

  const tick = () => {
    while (song && nextTime < ac.currentTime + LOOKAHEAD) {
      playStep(ac, out, song, index, nextTime);
      nextTime += song.step;
      index = (index + 1) % song.length;
    }
  };

  return {
    play(trackName) {
      if (name === trackName && timer) return;
      clearInterval(timer);
      name = trackName;
      song = compile(TRACKS[trackName]);
      index = 0;
      nextTime = ac.currentTime + 0.1;
      timer = setInterval(tick, TICK_MS);
    },
    stop() {
      clearInterval(timer);
      timer = 0;
    },
    get current() {
      return name;
    },
  };
}
