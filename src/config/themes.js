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
  // Pescadería: puerto al mediodía, mar en dos azules y playa de arena.
  pescaderia: {
    sky: ['#1f8fe6', '#6fd0ff', '#e0f8ff'],
    sun: '#fffbd0',
    sunGlow: 'rgba(255, 250, 200, 0.85)',
    cloud: '#ffffff',
    cloudShade: '#c4e6ff',
    hills: [
      { top: '#4fd2e8', bottom: '#2a9fd0', edge: '#bdf4ff' },
      { top: '#2ab3d9', bottom: '#1478b8', edge: '#8fe6ff' },
      { top: '#ffe3a3', bottom: '#f2c46b', edge: '#fff4d1' },
    ],
    tree: { leaf: '#3fae4a', leafLight: '#7fd36c', trunk: '#a8743f' },
    boats: { hull: '#e8463c', sail: '#ffffff' },
    flowers: ['#ffffff', '#ffb38a', '#ff8fb0', '#fff1a8'],
  },
  // Heladería: cielo de invierno lila y colinas de nieve, menta y fresa.
  heladeria: {
    sky: ['#7f9cff', '#b8c8ff', '#f0f4ff'],
    sun: '#ffffff',
    sunGlow: 'rgba(230, 240, 255, 0.9)',
    cloud: '#ffffff',
    cloudShade: '#d6defa',
    hills: [
      { top: '#ffd6e6', bottom: '#f5a9c8', edge: '#ffffff' },
      { top: '#c9f5e6', bottom: '#8fdcc4', edge: '#ffffff' },
      { top: '#ffffff', bottom: '#dfe8f5', edge: '#ffffff' },
    ],
    tree: { leaf: '#7fcfb0', leafLight: '#ffffff', trunk: '#a8743f' },
    flowers: ['#ff6b9a', '#6fd6ff', '#ffd23f', '#b06bff'],
  },
  // Pizzería: atardecer de la Toscana, viñedos y cipreses.
  pizzeria: {
    sky: ['#ff8a4a', '#ffc27a', '#fff0c8'],
    sun: '#fff2b0',
    sunGlow: 'rgba(255, 200, 120, 0.9)',
    cloud: '#fff6ea',
    cloudShade: '#ffd6b0',
    hills: [
      { top: '#c9c46a', bottom: '#a3a043', edge: '#ece9a0' },
      { top: '#9fbf4a', bottom: '#6e9a2a', edge: '#cde08a' },
      { top: '#e0a46a', bottom: '#c27a3f', edge: '#f5cfa0' },
    ],
    tree: { leaf: '#2f6a2a', leafLight: '#4f8f3a', trunk: '#6a4020' },
    flowers: ['#ff5a3c', '#ffd23f', '#ffffff', '#b06bff'],
  },
  // Tapas de León: cielo limpio de meseta, páramo dorado y chopos.
  tapas: {
    sky: ['#2a7fe0', '#7fc4ff', '#eaf6ff'],
    sun: '#fff6c8',
    sunGlow: 'rgba(255, 240, 180, 0.85)',
    cloud: '#ffffff',
    cloudShade: '#cfe0f5',
    hills: [
      { top: '#a9c46a', bottom: '#7f9e43', edge: '#d6e8a0' },
      { top: '#e8c46a', bottom: '#c99a3a', edge: '#f8e3a8' },
      { top: '#d98a4a', bottom: '#a85a2a', edge: '#f2b88a' },
    ],
    tree: { leaf: '#5a9a3a', leafLight: '#8fc45a', trunk: '#7a5030' },
    flowers: ['#ff5a3c', '#ffffff', '#ffd23f', '#8a6fe0'],
  },
});

export const themeFor = (worldId) => THEMES[worldId] ?? THEMES.desayuno;
