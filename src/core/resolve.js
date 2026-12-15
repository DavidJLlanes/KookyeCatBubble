// Resuelve un disparo ya enganchado en (row, col): grupo de comida, helado
// que se descongela, picantes que explotan, gatitos que comen y bolas que
// caen. Modifica el tablero y devuelve qué pasó, celda a celda con su código,
// para que la partida (y el bot) lo puntúen y lo animen.
import { MATCH_MIN } from '../config/game.js';
import { isFoodCode } from '../config/foods.js';
import { isKittenCode } from '../config/diners.js';
import { CHILI, isFrozen, thawed } from '../config/specials.js';
import { findCluster } from './matcher.js';
import { findFloating } from './floating.js';
import { neighborsWhere, blastCells } from './specials.js';

export function resolveLanding(board, row, col) {
  const out = { matched: false, popped: [], thawed: [], blasted: [], kittens: [], floating: [] };
  const take = (list, [r, c]) => {
    if (board[r][c] === null) return;
    list.push([r, c, board[r][c]]);
    board[r][c] = null;
  };
  const cluster = isFoodCode(board[row][col]) ? findCluster(board, row, col) : [[row, col]];
  out.matched = cluster.length >= MATCH_MIN;
  const chilis = neighborsWhere(board, [[row, col]], (code) => code === CHILI);
  if (out.matched) {
    chilis.push(...neighborsWhere(board, cluster, (code) => code === CHILI));
    for (const cell of neighborsWhere(board, cluster, isKittenCode)) take(out.kittens, cell);
    for (const [r, c] of neighborsWhere(board, cluster, isFrozen)) {
      out.thawed.push([r, c, board[r][c]]);
      board[r][c] = thawed(board[r][c]);
    }
    for (const cell of cluster) take(out.popped, cell);
  }
  if (chilis.length) {
    for (const cell of blastCells(board, chilis)) {
      take(isKittenCode(board[cell[0]][cell[1]]) ? out.kittens : out.blasted, cell);
    }
  }
  for (const cell of findFloating(board)) {
    take(isKittenCode(board[cell[0]][cell[1]]) ? out.kittens : out.floating, cell);
  }
  return out;
}
