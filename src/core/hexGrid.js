// Rejilla hexagonal con filas impares desplazadas medio hueco a la derecha.
// Filas pares: COLS celdas. Filas impares: COLS - 1 celdas.
import { COLS, RADIUS, DIAMETER, ROW_HEIGHT } from '../config/game.js';

export const rowLength = (row) => (row % 2 === 0 ? COLS : COLS - 1);

export const isValidCell = (row, col, maxRows) =>
  row >= 0 && row < maxRows && col >= 0 && col < rowLength(row);

export function cellCenter(row, col, offsetY = 0) {
  return {
    x: RADIUS + col * DIAMETER + (row % 2 === 1 ? RADIUS : 0),
    y: RADIUS + row * ROW_HEIGHT + offsetY,
  };
}

const EVEN_STEPS = [[-1, -1], [-1, 0], [0, -1], [0, 1], [1, -1], [1, 0]];
const ODD_STEPS = [[-1, 0], [-1, 1], [0, -1], [0, 1], [1, 0], [1, 1]];

export function neighbors(row, col, maxRows) {
  const steps = row % 2 === 0 ? EVEN_STEPS : ODD_STEPS;
  const result = [];
  for (const [dr, dc] of steps) {
    const r = row + dr;
    const c = col + dc;
    if (isValidCell(r, c, maxRows)) result.push([r, c]);
  }
  return result;
}

export const cellKey = (row, col) => row * 64 + col;
