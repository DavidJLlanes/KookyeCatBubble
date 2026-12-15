// Paletas de gatos. `pattern` elige el pelaje en render/cat/patterns.
// Suki es el gato por defecto; el resto se desbloquearán en la Fase 6.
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
});

export const DEFAULT_CAT = 'suki';
