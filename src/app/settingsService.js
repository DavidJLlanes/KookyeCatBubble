// Ajustes en marcha: guarda cada cambio, lo pasa al sonido y aplica la
// calidad gráfica (con `onQuality` se vuelven a ajustar los lienzos).
import { setQuality } from '../render/quality.js';

export function createSettingsService({ store, audio, onQuality }) {
  let settings = store.load();
  setQuality(settings.quality);

  const save = (patch) => {
    settings = { ...settings, ...patch };
    store.save(settings);
  };

  return {
    get: () => ({ ...settings }),
    setSound(key, on) {
      audio.unlock();
      audio.set(key, on);
      save({ [key]: on });
    },
    setQuality(level) {
      save({ quality: level });
      setQuality(settings.quality);
      onQuality();
    },
  };
}
