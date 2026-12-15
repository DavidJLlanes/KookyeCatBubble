// Bolas que ya no están unidas al techo (fila 0) y deben caer.
import { neighbors, cellKey } from './hexGrid.js';
import { forEachBubble } from './board.js';

function anchoredKeys(board) {
  const seen = new Set();
  const stack = [];
  board[0]?.forEach((code, c) => {
    if (code !== null) {
      seen.add(cellKey(0, c));
      stack.push([0, c]);
    }
  });
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [nr, nc] of neighbors(r, c, board.length)) {
      const key = cellKey(nr, nc);
      if (seen.has(key) || board[nr][nc] === null) continue;
      seen.add(key);
      stack.push([nr, nc]);
    }
  }
  return seen;
}

export function findFloating(board) {
  const anchored = anchoredKeys(board);
  const floating = [];
  forEachBubble(board, (_, r, c) => {
    if (!anchored.has(cellKey(r, c))) floating.push([r, c]);
  });
  return floating;
}
