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
  // Dim sum y ramen: atardecer malva, montañas verdes y cerezos en flor.
  dimsum: {
    sky: ['#5a6fd0', '#c79be0', '#ffd9c8'],
    sun: '#fff0d8',
    sunGlow: 'rgba(255, 200, 210, 0.85)',
    cloud: '#fff6fa',
    cloudShade: '#e6c8e8',
    hills: [
      { top: '#6fae8a', bottom: '#3f7a5a', edge: '#a9d8bc' },
      { top: '#8fcf6a', bottom: '#5a9a3a', edge: '#c4ec9a' },
      { top: '#b8d86a', bottom: '#7fae3a', edge: '#e0f2a8' },
    ],
    tree: { leaf: '#ffa8c8', leafLight: '#ffd6e6', trunk: '#6a3a2a' },
    flowers: ['#ffa8c8', '#ffffff', '#ff5a5a', '#ffd23f'],
  },
  // Tacos: desierto al mediodía, mesetas rojizas y cactus.
  tacos: {
    sky: ['#1fa0e6', '#7fd6ff', '#fff4d8'],
    sun: '#fff6b0',
    sunGlow: 'rgba(255, 230, 140, 0.9)',
    cloud: '#ffffff',
    cloudShade: '#ffe0c0',
    hills: [
      { top: '#e8885a', bottom: '#c25a2a', edge: '#ffc4a0' },
      { top: '#f2b46a', bottom: '#d98a3a', edge: '#ffe0b0' },
      { top: '#ffd98f', bottom: '#f0b45a', edge: '#fff0c8' },
    ],
    tree: { leaf: '#3f9a4a', leafLight: '#6fc46a', trunk: '#3f9a4a' },
    cactus: { body: '#3f9a4a', light: '#7fd06a', flower: '#ff5a8a' },
    flowers: ['#ff3d7a', '#ffd23f', '#3fd6e8', '#ff8a1a'],
  },
  // Golosinas: cielo de algodón de azúcar, colinas de nata y piruletas.
  golosinas: {
    sky: ['#ff8ac8', '#ffc4e4', '#fff0f8'],
    sun: '#fffbe0',
    sunGlow: 'rgba(255, 240, 200, 0.9)',
    cloud: '#ffffff',
    cloudShade: '#ffd0ec',
    hills: [
      { top: '#c79aff', bottom: '#9a5ae8', edge: '#ecd8ff' },
      { top: '#8ae8c8', bottom: '#3fc49a', edge: '#d8fff0' },
      { top: '#ffe0b0', bottom: '#ffb8d0', edge: '#fff6e8' },
    ],
    tree: { leaf: '#ff4a8a', leafLight: '#ffd0e4', trunk: '#fff8ec' },
    flowers: ['#ff3d7a', '#ffd23f', '#3fd6e8', '#8a5aff'],
  },
  // Banquete final: atardecer dorado sobre jardines de palacio en fiesta.
  banquete: {
    sky: ['#6a3ac8', '#ff8a6a', '#ffe0a0'],
    sun: '#fff0b0',
    sunGlow: 'rgba(255, 210, 120, 0.95)',
    cloud: '#fff4e8',
    cloudShade: '#ffc8a8',
    hills: [
      { top: '#3fae5a', bottom: '#1f7a3a', edge: '#a8f0b0' },
      { top: '#b83a5a', bottom: '#7a1a3a', edge: '#ffa8c0' },
      { top: '#ffd870', bottom: '#f0a830', edge: '#fff2c0' },
    ],
    tree: { leaf: '#1f7a3a', leafLight: '#5fc46a', trunk: '#7a4a1a' },
    flowers: ['#ffd23f', '#ff3d7a', '#ffffff', '#3fd6e8'],
  },
});

export const themeFor = (worldId) => THEMES[worldId] ?? THEMES.desayuno;
