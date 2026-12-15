// Tablero: array de filas; cada celda es un código de comida o null.
import { rowLength } from './hexGrid.js';

export function createBoard(rows) {
  return Array.from({ length: rows }, (_, r) => new Array(rowLength(r)).fill(null));
}

export function forEachBubble(board, fn) {
  for (let r = 0; r < board.length; r++) {
    const row = board[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] !== null) fn(row[c], r, c);
    }
  }
}

export function countBubbles(board, accept = () => true) {
  let total = 0;
  forEachBubble(board, (code) => {
    if (accept(code)) total++;
  });
  return total;
}

export function cellsWhere(board, accept) {
  const cells = [];
  forEachBubble(board, (code, r, c) => {
    if (accept(code)) cells.push([r, c]);
  });
  return cells;
}

export function typesOnBoard(board) {
  const types = new Set();
  forEachBubble(board, (code) => types.add(code));
  return types;
}

export function lowestRow(board) {
  let lowest = -1;
  forEachBubble(board, (_, r) => {
    if (r > lowest) lowest = r;
  });
  return lowest;
}

export const isBoardEmpty = (board) => countBubbles(board) === 0;

export function removeCells(board, cells) {
  for (const [r, c] of cells) board[r][c] = null;
}
