// Paleta del escenario de cada mundo (cielo, sol, nubes, colinas, flores).
export const THEMES = Object.freeze({
  desayuno: {
    sky: ['#2fa8ff', '#7fd3ff', '#d8f6ff'],
    sun: '#fff6a8',
    sunGlow: 'rgba(255, 236, 150, 0.85)',
    cloud: '#ffffff',
    cloudShade: '#cde8ff',
    hills: [
      { top: '#b6ec7a', bottom: '#86cf4f', edge: '#d7f9a8' },
      { top: '#8fdc55', bottom: '#5cb532', edge: '#c3f28c' },
      { top: '#6fcd3f', bottom: '#3f9a22', edge: '#a9ea72' },
    ],
    tree: { leaf: '#4fae2c', leafLight: '#7fd34c', trunk: '#8a5530' },
    flowers: ['#ff5f86', '#ffd23f', '#ffffff', '#ff9a3c'],
  },
  // Pastelería: cielo de algodón de azúcar y colinas de nata y menta.
  pasteleria: {
    sky: ['#ff8fc4', '#ffbfdc', '#fff0e6'],
    sun: '#fffbe0',
    sunGlow: 'rgba(255, 220, 235, 0.9)',
    cloud: '#ffffff',
    cloudShade: '#ffd3e6',
    hills: [
      { top: '#fff0f6', bottom: '#ffd0e4', edge: '#ffffff' },
      { top: '#b8f0d8', bottom: '#82d9b6', edge: '#dcfbec' },
      { top: '#ffc2dc', bottom: '#f58fbb', edge: '#ffe0ee' },
    ],
    tree: { leaf: '#ff8fbf', leafLight: '#ffc4dc', trunk: '#a8673a' },
    flowers: ['#ffffff', '#ffe36b', '#8fe0ff', '#c79bff'],
  },
});

export const themeFor = (worldId) => THEMES[worldId] ?? THEMES.desayuno;
