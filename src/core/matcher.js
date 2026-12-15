// Grupo conectado de bolas del mismo tipo que la celda dada.
import { neighbors, cellKey } from './hexGrid.js';

export function findCluster(board, row, col) {
  const type = board[row]?.[col] ?? null;
  if (type === null) return [];
  const seen = new Set([cellKey(row, col)]);
  const stack = [[row, col]];
  const cluster = [];
  while (stack.length) {
    const [r, c] = stack.pop();
    cluster.push([r, c]);
    for (const [nr, nc] of neighbors(r, c, board.length)) {
      const key = cellKey(nr, nc);
      if (seen.has(key) || board[nr][nc] !== type) continue;
      seen.add(key);
      stack.push([nr, nc]);
    }
  }
  return cluster;
}
