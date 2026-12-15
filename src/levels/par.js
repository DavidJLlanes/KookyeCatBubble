// Disparos para 3 estrellas si el nivel no fija `par`: según cuánta comida
// tiene (gatitos, queso y picante no cuentan).
import { countBubbles } from '../core/board.js';
import { isEdibleCode } from '../config/specials.js';

export const PAR_BUBBLES_PER_SHOT = 2.4;

export const defaultPar = (board) => Math.ceil(countBubbles(board, isEdibleCode) / PAR_BUBBLES_PER_SHOT);
