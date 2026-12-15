// Convierte el patrón de texto de un nivel en un tablero, validándolo.
import { MAX_ROWS, DANGER_ROW } from '../config/game.js';
import { EMPTY_CODE, isFoodCode } from '../config/foods.js';
import { isKittenCode } from '../config/diners.js';
import { isSpecialCode } from '../config/specials.js';
import { isBossCode } from '../config/bosses.js';
import { createBoard } from '../core/board.js';
import { rowLength } from '../core/hexGrid.js';

export function parsePattern(pattern, maxRows = MAX_ROWS) {
  if (pattern.length > DANGER_ROW) {
    throw new Error(`El patrón tiene ${pattern.length} filas; máximo ${DANGER_ROW}`);
  }
  const board = createBoard(maxRows);
  pattern.forEach((line, r) => {
    const cells = line.replace(/\s+/g, '');
    if (cells.length !== rowLength(r)) {
      throw new Error(`Fila ${r}: esperaba ${rowLength(r)} celdas y hay ${cells.length}`);
    }
    [...cells].forEach((code, c) => {
      if (code === EMPTY_CODE) return;
      if (!isFoodCode(code) && !isKittenCode(code) && !isSpecialCode(code) && !isBossCode(code)) throw new Error(`Fila ${r}: código desconocido «${code}»`);
      board[r][c] = code;
    });
  });
  return board;
}
