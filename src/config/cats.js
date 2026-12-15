// Paletas de gatos. `pattern` elige el pelaje en render/cat/patterns.
// Suki es el gato por defecto; el resto se desbloquean con estrellas.
const SHARED = Object.freeze({
  nose: '#f29aa3',
  earInner: '#f6bcc2',
  outline: '#9a5f3c',
  blush: 'rgba(255, 110, 130, 0.42)',
});

export const CATS = Object.freeze({
  suki: {
    ...SHARED,
    name: 'Suki',
    pattern: 'bicolor',
    base: '#fffaf2',
    patch: '#f39a45',
    stripe: '#d06a22',
    belly: '#fffaf2',
    eye: '#efa22a',
  },
  niebla: {
    ...SHARED,
    name: 'Niebla',
    pattern: 'solid',
    base: '#9eabbd',
    patch: '#9eabbd',
    stripe: '#7c8a9d',
    belly: '#c8d1dc',
    eye: '#e9a43b',
  },
  regaliz: {
    ...SHARED,
    name: 'Regaliz',
    pattern: 'solid',
    base: '#3b3640',
    patch: '#3b3640',
    stripe: '#2a262e',
    belly: '#4c4652',
    eye: '#9fd35c',
    outline: '#1e1a22',
  },
  natilla: {
    ...SHARED,
    name: 'Natilla',
    pattern: 'solid',
    base: '#f3d8ab',
    patch: '#f3d8ab',
    stripe: '#ddb478',
    belly: '#fbecd2',
    eye: '#d6893a',
  },
  canela: {
    ...SHARED,
    name: 'Canela',
    pattern: 'tabby',
    base: '#d9a066',
    patch: '#d9a066',
    stripe: '#8a5a2e',
    belly: '#f6e2c4',
    eye: '#7fbf4a',
  },
  galleta: {
    ...SHARED,
    name: 'Galleta',
    pattern: 'calico',
    base: '#fffaf2',
    patch: '#f39a45',
    stripe: '#3b3640',
    belly: '#fffaf2',
    eye: '#efa22a',
  },
  moka: {
    ...SHARED,
    name: 'Moka',
    pattern: 'siamese',
    base: '#f6ead6',
    patch: '#6b4a3a',
    stripe: '#5a3c2e',
    belly: '#fbf3e6',
    eye: '#5ab4f0',
    outline: '#7a5a46',
  },
});

export const DEFAULT_CAT = 'suki';

// Estrellas del Viaje necesarias para desbloquear cada gato, en orden.
export const CAT_UNLOCKS = Object.freeze([
  ['suki', 0],
  ['niebla', 10],
  ['natilla', 20],
  ['regaliz', 30],
  ['canela', 45],
  ['galleta', 60],
  ['moka', 75],
]);
