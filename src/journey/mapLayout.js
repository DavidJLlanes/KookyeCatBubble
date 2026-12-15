// Posiciones de los niveles en el mapa: camino en zigzag suave de abajo
// (nivel 1) hacia arriba. x es fracción del ancho (0–1), y en píxeles.
export const MAP_STEP_Y = 92;
export const MAP_PADDING = 70;
export const MAP_TOP_SPACE = 236;
const AMPLITUDE = 0.3;
const FREQUENCY = 0.85;

// `bottomSpace` deja sitio bajo el nivel 1 (cartel del mundo anterior).
export function mapLayout(count, bottomSpace = 0) {
  const bottom = MAP_PADDING + bottomSpace;
  const height = MAP_TOP_SPACE + bottom + Math.max(0, count - 1) * MAP_STEP_Y;
  const nodes = Array.from({ length: count }, (_, i) => ({
    index: i,
    x: 0.5 + Math.sin(i * FREQUENCY) * AMPLITUDE,
    y: height - bottom - i * MAP_STEP_Y,
  }));
  return { nodes, height };
}

// Lado (-1 izquierda, 1 derecha) en el que Suki se sienta junto a un nivel:
// el contrario al del siguiente nivel, para no taparlo.
export function markerSide(nodes, index) {
  const here = nodes[index];
  const other = nodes[index + 1] ?? nodes[index - 1];
  if (!here || !other) return 1;
  return other.x > here.x ? -1 : 1;
}
