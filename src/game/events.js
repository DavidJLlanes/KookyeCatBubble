// Avisos de la partida para el sonido (y lo que venga): la lógica los apunta
// y la app los recoge en cada fotograma. El juego no sabe quién los escucha.
// Tipos: shoot, swap, stick, pop {count}, drop {count}, ceiling, kitten,
// belly, win, lose.
export function emit(state, type, data = {}) {
  state.events.push({ type, ...data });
}

export function drainEvents(state) {
  const events = state.events;
  state.events = [];
  return events;
}
