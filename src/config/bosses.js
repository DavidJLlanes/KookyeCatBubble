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
});
