// Calidad gráfica elegida en Ajustes. «alta» dibuja a la densidad real de la
// pantalla (hasta 2×) y anima el fondo a 30 fps; «ahorro» baja la densidad y
// anima el fondo a 8 fps para gastar menos batería en móviles modestos.
const LEVELS = {
  alta: { gameDpr: 2, backdropDpr: 1.5, backdropFps: 30 },
  ahorro: { gameDpr: 1.25, backdropDpr: 1, backdropFps: 8 },
};

let current = LEVELS.alta;

export function setQuality(level) {
  current = LEVELS[level] ?? LEVELS.alta;
}

export const gameMaxDpr = () => current.gameDpr;
export const backdropMaxDpr = () => current.backdropDpr;
export const backdropFrameMs = () => 1000 / current.backdropFps;
