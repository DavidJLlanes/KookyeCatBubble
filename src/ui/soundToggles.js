// Botones de música y efectos (portada y Ajustes). Recuerdan su estado y
// `paint` los repinta al volver a la pantalla.
export function bindSoundToggles(root, settings) {
  const buttons = [...root.querySelectorAll('[data-toggle]')];

  const paint = () => {
    const current = settings.get();
    for (const button of buttons) {
      const on = current[button.dataset.toggle];
      button.classList.toggle('is-off', !on);
      button.setAttribute('aria-pressed', String(on));
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const key = button.dataset.toggle;
      settings.setSound(key, !settings.get()[key]);
      paint();
    });
  }
  paint();
  return { paint };
}
