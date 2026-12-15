// Motor de sonido: crea el AudioContext al primer toque (los navegadores no
// dejan sonar antes), con un bus para efectos y otro para música que se
// encienden y apagan por separado.
import { SFX } from './sfx.js';
import { createMusic } from './music.js';

const MUSIC_VOLUME = 0.5;
const SFX_VOLUME = 0.9;

export function createAudio(settings) {
  let ac = null;
  let sfxBus = null;
  let musicBus = null;
  let music = null;
  let wanted = null;

  function init() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ac = new Ctx();
    const master = ac.createDynamicsCompressor();
    master.connect(ac.destination);
    sfxBus = ac.createGain();
    musicBus = ac.createGain();
    sfxBus.connect(master);
    musicBus.connect(master);
    music = createMusic(ac, musicBus);
    apply();
    return true;
  }

  function apply() {
    if (!ac) return;
    sfxBus.gain.value = settings.sfx ? SFX_VOLUME : 0;
    musicBus.gain.value = MUSIC_VOLUME;
    if (settings.music && wanted) music.play(wanted);
    else music.stop();
  }

  return {
    unlock() {
      if (!ac && !init()) return;
      if (ac.state === 'suspended') ac.resume();
      apply();
    },
    play(name, opts) {
      if (!ac || !settings.sfx || ac.state !== 'running') return;
      SFX[name]?.(ac, sfxBus, ac.currentTime + 0.005, opts);
    },
    music(track) {
      wanted = track;
      apply();
    },
    set(key, on) {
      settings[key] = on;
      apply();
    },
    get settings() {
      return { ...settings };
    },
  };
}
