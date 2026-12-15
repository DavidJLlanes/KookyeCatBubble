// Comidas de las bolas. `code` es el carácter usado en los patrones de nivel.
// Cada comida tiene color (tinte) y forma (icono) distintos: se distinguen
// también sin ver bien los colores.
export const FOODS = Object.freeze({
  r: { name: 'Fresa', tint: '#ff3d5e', icon: 'strawberry' },
  y: { name: 'Huevo frito', tint: '#ffcc1a', icon: 'egg' },
  o: { name: 'Tostada', tint: '#ff8c1a', icon: 'toast' },
  b: { name: 'Arándano', tint: '#2f8cff', icon: 'blueberry' },
  g: { name: 'Kiwi', tint: '#4cce2a', icon: 'kiwi' },
  p: { name: 'Uvas', tint: '#a84dff', icon: 'grapes' },
});

export const FOOD_CODES = Object.freeze(Object.keys(FOODS));
export const EMPTY_CODE = '.';

export const isFoodCode = (code) => Object.hasOwn(FOODS, code);
