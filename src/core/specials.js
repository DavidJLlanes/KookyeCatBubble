// Reglas puras de las bolas especiales sobre el tablero.
import { isFoodCode } from '../config/foods.js';
import { CHILI } from '../config/specials.js';
import { isBossCode } from '../config/bosses.js';
import { neighbors, cellKey } from './hexGrid.js';
import { findCluster } from './matcher.js';

// Vecinos (sin repetir) de un grupo de celdas que cumplen `accept`.
export function neighborsWhere(board, cells, accept) {
  const found = new Map();
  for (const [r, c] of cells) {
    for (const [nr, nc] of neighbors(r, c, board.length)) {
      if (board[nr][nc] !== null && accept(board[nr][nc])) found.set(cellKey(nr, nc), [nr, nc]);
    }
  }
  return [...found.values()];
}

// Azúcar: la comida vecina con la que formaría el grupo más grande.
export function chooseRainbowType(board, row, col) {
  let best = null;
  let bestSize = 0;
  for (const [r, c] of neighbors(row, col, board.length)) {
    const code = board[r][c];
    if (!isFoodCode(code)) continue;
    const size = findCluster(board, r, c).length;
    if (size > bestSize) {
      best = code;
      bestSize = size;
    }
  }
  return best;
}

// Celdas que vuelan al explotar los picantes dados, con reacción en cadena.
// El jefe no vuela: recibe daño (lo cuenta core/resolve.js).
export function blastCells(board, chilis) {
  const blown = new Map();
  const queue = [...chilis];
  const lit = new Set(queue.map(([r, c]) => cellKey(r, c)));
  while (queue.length) {
    const [r, c] = queue.shift();
    blown.set(cellKey(r, c), [r, c]);
    for (const [nr, nc] of neighbors(r, c, board.length)) {
      const code = board[nr][nc];
      if (code === null) continue;
      const key = cellKey(nr, nc);
      if (code === CHILI && !lit.has(key)) {
        lit.add(key);
        queue.push([nr, nc]);
      } else if (code !== CHILI && !isBossCode(code)) {
        blown.set(key, [nr, nc]);
      }
    }
  }
  return [...blown.values()];
}
