// Comidas de las bolas. `code` es el carácter usado en los patrones de nivel.
// Cada comida tiene color (tinte) y forma (icono) distintos: se distinguen
// también sin ver bien los colores.
export const FOODS = Object.freeze({
  r: { name: 'Fresa', tint: '#ff7d8b', icon: 'strawberry' },
  y: { name: 'Huevo frito', tint: '#ffd447', icon: 'egg' },
  o: { name: 'Tostada', tint: '#ffa65a', icon: 'toast' },
  b: { name: 'Arándano', tint: '#6fa3ff', icon: 'blueberry' },
  g: { name: 'Kiwi', tint: '#8cd96a', icon: 'kiwi' },
  p: { name: 'Uvas', tint: '#c18bff', icon: 'grapes' },
});

export const FOOD_CODES = Object.freeze(Object.keys(FOODS));
export const EMPTY_CODE = '.';

export const isFoodCode = (code) => Object.hasOwn(FOODS, code);
