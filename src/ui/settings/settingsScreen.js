// Pantalla «Ajustes»: música, efectos, calidad gráfica y estado sin conexión.
import { qs, setText, onAction } from '../dom.js';
import { bindSoundToggles } from '../soundToggles.js';
import { offlineText } from './offlineStatus.js';

const QUALITY_NOTES = {
  alta: 'Cristal nítido y fondo animado.',
  ahorro: 'Menos detalle y fondo más tranquilo: gasta menos batería.',
};

export function createSettingsScreen({ settings, onBack }) {
  const root = qs('#screen-settings');
  const segments = [...root.querySelectorAll('[data-quality]')];
  const qualityNote = qs('#quality-note');
  const offlineNote = qs('#offline-note');
  const toggles = bindSoundToggles(root, settings);

  const paintQuality = () => {
    const level = settings.get().quality;
    for (const segment of segments) {
      const on = segment.dataset.quality === level;
      segment.classList.toggle('is-on', on);
      segment.setAttribute('aria-checked', String(on));
    }
    setText(qualityNote, QUALITY_NOTES[level]);
  };

  for (const segment of segments) {
    segment.addEventListener('click', () => {
      settings.setQuality(segment.dataset.quality);
      paintQuality();
    });
  }
  onAction(root, 'home', onBack);

  return {
    show() {
      toggles.paint();
      paintQuality();
      offlineText().then((text) => setText(offlineNote, text));
    },
  };
}
