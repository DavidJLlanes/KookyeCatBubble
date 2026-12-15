// Muestra una pantalla (section.screen) y oculta las demás.
export function showScreen(id) {
  document.querySelectorAll('.screen').forEach((screen) => {
    const active = screen.id === `screen-${id}`;
    screen.classList.toggle('is-active', active);
    screen.toggleAttribute('inert', !active);
  });
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
}
