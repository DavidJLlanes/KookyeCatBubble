// Barriga de Suki: se llena con lo que come. Las bolas que caen llenan más.
// La capacidad es la comida inicial por CAPACITY_FACTOR (1,5): limpiar la mesa
// no basta, hay que soltar bloques grandes. El bot la llena en ~la mitad de
// las partidas; una persona, menos. Es un reto extra con premio en puntos.
export const BELLY = Object.freeze({
  POP_WEIGHT: 1,
  DROP_WEIGHT: 2,
  CAPACITY_FACTOR: 1.5,
  // Con gatitos el nivel acaba antes (no hace falta limpiar la mesa).
  KITTEN_CAPACITY_FACTOR: 0.9,
  FULL_BONUS: 500,
});
