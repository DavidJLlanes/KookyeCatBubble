// Botones de música y efectos de la portada. Recuerdan su estado.
export function bindSoundToggles(root, { audio, save }) {
  const buttons = [...root.querySelectorAll('[data-toggle]')];

  const paint = () => {
    const settings = audio.settings;
    for (const button of buttons) {
      const on = settings[button.dataset.toggle];
      button.classList.toggle('is-off', !on);
      button.setAttribute('aria-pressed', String(on));
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const key = button.dataset.toggle;
      audio.unlock();
      audio.set(key, !audio.settings[key]);
      save(audio.settings);
      paint();
    });
  }
  paint();
}
