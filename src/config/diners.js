// Gatitos comensales: esperan dentro de una burbuja con hambre. Se les da de
// comer reventando comida a su lado (o soltándolos). Cada código de patrón
// es un gatito con su paleta de config/cats.js.
export const KITTENS = Object.freeze({
  1: 'niebla',
  2: 'regaliz',
  3: 'natilla',
});

export const KITTEN_CODES = Object.freeze(Object.keys(KITTENS));

export const isKittenCode = (code) => Object.hasOwn(KITTENS, code);

export const KITTEN_CHEERS = Object.freeze(['¡Gracias!', '¡Ñam!', '¡Miau!', '¡Qué rico!']);
