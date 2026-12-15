// Rectángulo que ocupan las celdas del jefe en el tablero.
import { RADIUS } from '../../config/game.js';
import { isBossCode } from '../../config/bosses.js';
import { forEachBubble } from '../../core/board.js';
import { cellCenter } from '../../core/hexGrid.js';

export function bossBounds(board, offsetY) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  forEachBubble(board, (code, r, c) => {
    if (!isBossCode(code)) return;
    const p = cellCenter(r, c, offsetY);
    minX = Math.min(minX, p.x - RADIUS);
    maxX = Math.max(maxX, p.x + RADIUS);
    minY = Math.min(minY, p.y - RADIUS);
    maxY = Math.max(maxY, p.y + RADIUS);
  });
  if (minX === Infinity) return null;
  return { x: (minX + maxX) / 2, y: (minY + maxY) / 2, w: maxX - minX, h: maxY - minY, bottom: maxY };
}
