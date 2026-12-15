// Disparos para 3 estrellas si el nivel no fija `par`: según cuántas bolas tiene.
import { countBubbles } from '../core/board.js';

export const PAR_BUBBLES_PER_SHOT = 2.4;

export const defaultPar = (board) => Math.ceil(countBubbles(board) / PAR_BUBBLES_PER_SHOT);
