// Une el sonido con el juego: desbloquea el audio al primer toque, suena al
// pulsar botones, traduce los avisos de la partida en efectos y elige la
// música de cada pantalla.
const TRACK_FOR_SCREEN = { menu: 'menu', journey: 'menu', cats: 'menu', settings: 'menu', achievements: 'menu', game: 'game' };

export function connectSound(audio) {
  const unlock = () => audio.unlock();
  window.addEventListener('pointerdown', unlock, { capture: true });
  window.addEventListener('keydown', unlock, { capture: true });
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('.btn, .level-node, .cat-card')) audio.play('tap');
  });

  return {
    screen(name) {
      audio.music(TRACK_FOR_SCREEN[name] ?? null);
    },
    events(list) {
      for (const event of list) audio.play(event.type, event);
    },
  };
}
