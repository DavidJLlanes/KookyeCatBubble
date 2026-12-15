// Huecos donde el jefe puede servir comida nueva: celdas vacías pegadas a
// algo (al jefe o a otras bolas) y por encima de `maxRow`, para no llenar la
// mesa de golpe. Devuelve hasta `count` celdas elegidas con el aleatorio dado.
import { forEachBubble } from './board.js';
import { neighbors, cellKey } from './hexGrid.js';

export function serveCells(board, rng, count, maxRow) {
  const free = new Map();
  forEachBubble(board, (_, r, c) => {
    for (const [nr, nc] of neighbors(r, c, board.length)) {
      if (nr <= maxRow && board[nr][nc] === null) free.set(cellKey(nr, nc), [nr, nc]);
    }
  });
  const pool = [...free.values()].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const chosen = [];
  while (chosen.length < count && pool.length) {
    chosen.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  }
  return chosen;
}
