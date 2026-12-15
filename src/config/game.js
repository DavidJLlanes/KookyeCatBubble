// Medidas y tiempos del juego, en unidades lógicas (el lienzo se escala).
const deg = (d) => (d * Math.PI) / 180;

export const COLS = 8;
export const RADIUS = 20;
export const DIAMETER = RADIUS * 2;
export const ROW_HEIGHT = (DIAMETER * Math.sqrt(3)) / 2;
export const MAX_ROWS = 14;

export const BOARD_WIDTH = COLS * DIAMETER;
export const BOARD_HEIGHT = 540;
export const DANGER_ROW = 11;
export const DANGER_Y = DIAMETER + DANGER_ROW * ROW_HEIGHT;
export const FLOOR_Y = 522;

export const LAUNCHER = Object.freeze({ x: BOARD_WIDTH / 2, y: 470 });
export const NEXT_SLOT = Object.freeze({ x: BOARD_WIDTH / 2 + 80, y: 498 });
export const SUKI_SLOT = Object.freeze({ x: 54, y: 530, size: 80 });

export const SHOT_SPEED = 960;
export const SHOT_SUBSTEP = 4;
export const SNAP_DISTANCE = DIAMETER * 0.86;

export const AIM_MIN = deg(9);
export const AIM_MAX = deg(171);
export const AIM_START = deg(90);
export const AIM_TURN_SPEED = deg(110);
export const AIM_GUIDE_LENGTH = 440;
export const AIM_GUIDE_SPACING = 14;

export const MATCH_MIN = 3;

export const FIXED_DT = 1 / 120;
export const MAX_FRAME_DT = 0.1;
export const POP_TIME = 0.32;
export const GRAVITY = 1700;
export const MOOD_TIME = 0.9;
export const END_DELAY = 0.9;
