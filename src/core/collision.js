// Detecta cuándo el disparo toca el techo o una bola, y elige la celda
// vacía donde se engancha (siempre pegada a algo).
import { RADIUS, SNAP_DISTANCE } from '../config/game.js';
import { cellCenter, neighbors, isValidCell, rowLength } from './hexGrid.js';
import { forEachBubble } from './board.js';

const dist2 = (ax, ay, bx, by) => (ax - bx) ** 2 + (ay - by) ** 2;

export function findContact(board, x, y, offsetY) {
  if (y - RADIUS <= offsetY) return { kind: 'ceiling' };
  const limit = SNAP_DISTANCE * SNAP_DISTANCE;
  let best = null;
  let bestD = limit;
  forEachBubble(board, (_, r, c) => {
    const p = cellCenter(r, c, offsetY);
    const d = dist2(x, y, p.x, p.y);
    if (d < bestD) {
      bestD = d;
      best = { kind: 'bubble', row: r, col: c };
    }
  });
  return best;
}

function candidateCells(board, contact) {
  if (contact.kind === 'ceiling') {
    return Array.from({ length: rowLength(0) }, (_, c) => [0, c]);
  }
  return neighbors(contact.row, contact.col, board.length);
}

function nearestEmpty(board, cells, x, y, offsetY) {
  let best = null;
  let bestD = Infinity;
  for (const [r, c] of cells) {
    if (!isValidCell(r, c, board.length) || board[r][c] !== null) continue;
    const p = cellCenter(r, c, offsetY);
    const d = dist2(x, y, p.x, p.y);
    if (d < bestD) {
      bestD = d;
      best = { row: r, col: c };
    }
  }
  return best;
}

export function chooseSnapCell(board, x, y, offsetY, contact) {
  return nearestEmpty(board, candidateCells(board, contact), x, y, offsetY);
}
