// Jefes: un plato gigante al final de cada mundo. Ocupa las celdas `X` del
// patrón (no casan, no caen y el picante no las rompe). Se le hace daño
// reventando o haciendo explotar comida pegada a él. Cada pocos disparos
// sirve comida nueva en huecos libres.
export const BOSS_CODE = 'X';

export const isBossCode = (code) => code === BOSS_CODE;

export const BOSSES = Object.freeze({
  tortiton: {
    name: 'El Gran Tortitón',
    hp: 18,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: tortitas, sirope, mantequilla y plato.
    colors: { cake: '#f2b25c', edge: '#b8692a', syrup: '#a3471c', butter: '#ffe27a', plate: '#ffffff' },
  },
  reina: {
    name: 'La Reina Tarta',
    hp: 22,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: bizcocho, nata rosa, fresas y corona.
    colors: { cake: '#ffe0b8', edge: '#c98a4a', cream: '#ffc2dc', creamEdge: '#d96a9a', berry: '#ff3d5e', crown: '#ffd23f' },
  },
  atun: {
    name: 'El Capitán Atún',
    hp: 24,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: lomo, costado, barriga, aletas y gorra.
    colors: { back: '#2a4f8a', side: '#7fa3c9', belly: '#eef4fa', fin: '#ffd23f', edge: '#132a4f', hat: '#1a3a6b' },
  },
  copon: {
    name: 'El Gran Copón',
    hp: 26,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: bolas (fresa, vainilla, menta), cristal y sirope.
    colors: { scoops: ['#ff8fb0', '#fff1d6', '#9be8c8'], scoopEdge: '#b0557a', glass: 'rgba(220, 240, 255, 0.9)', glassEdge: '#7fa3c9', syrup: '#7a3a1a' },
  },
  pizzone: {
    name: 'Don Pizzone',
    hp: 28,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: masa, tomate, queso, pepperoni y gorro de cocinero.
    colors: { crust: '#f2b45c', crustEdge: '#8a4a14', sauce: '#e8402a', cheese: '#fff1b8', pepperoni: '#b8231a', hat: '#ffffff' },
  },
  botillo: {
    name: 'El Botillo Bravo',
    hp: 30,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: tripa, atadura, cazuela de barro y boina.
    colors: { skin: '#b8402a', skinDark: '#6e1a0c', twine: '#f0e0c0', pot: '#c2703a', potEdge: '#6e3a14', beret: '#2a2a3a' },
  },
  bao: {
    name: 'El Gran Bao',
    hp: 32,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: masa, pliegues, vaporera de bambú y bigote de dragón.
    colors: { dough: '#fffaf0', fold: '#d8c8a8', steamer: '#c9d870', steamerEdge: '#5a7a1a', whisker: '#e8302a' },
  },
  tacoloco: {
    name: 'El Taco Loco',
    hp: 34,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: tortilla, relleno, lechuga, tomate y sombrero.
    colors: { shell: '#ffd23f', shellEdge: '#a3771a', meat: '#a8541a', lettuce: '#6fcf3a', tomato: '#e8302a', hat: '#e8a83a', hatBand: '#e8302a' },
  },
  osito: {
    name: 'El Osito Gigante',
    hp: 36,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: gominola, brillo, borde, pajarita y cara.
    colors: { gummy: '#e8203a', light: '#ff9aa8', edge: '#9a0a1e', bow: '#3fd6e8', face: '#5a0a14' },
  },
  chef: {
    name: 'El Chef Supremo',
    hp: 38,
    serveEvery: 3,
    serveCount: 3,
    // Paleta del dibujo: campana de plata, bandeja dorada, gorro y bigote.
    colors: { silver: '#f4f6fa', silverDark: '#9aa4b8', edge: '#5a6478', gold: '#ffd23f', goldEdge: '#a3771a', hat: '#ffffff', hatEdge: '#c8c8d8', face: '#3a2a1a' },
  },
});
