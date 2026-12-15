// Puntos: cada bola estallada vale 10; las que caen valen más cuantas más caigan.
export const POP_POINTS = 10;
export const DROP_POINTS = 20;

export const popScore = (count) => count * POP_POINTS;

export const dropScore = (count) => count * DROP_POINTS * Math.max(1, Math.floor(count / 3));

export const clearBonus = (shots, par) => Math.max(0, par - shots) * 50 + 500;
