// Mesa de picnic con mantel de cuadros rojos, dobladillo con ondas y sombra.
// Se genera una vez por resolución.
import { BOARD_WIDTH, BOARD_HEIGHT, FLOOR_Y } from '../config/game.js';

const TOP = FLOOR_Y - 6;
const DEPTH = BOARD_HEIGHT - TOP;
const CHECK = 14;
let cache = null;

function cloth(ctx) {
  ctx.fillStyle = '#fff4ea';
  ctx.fillRect(0, 0, BOARD_WIDTH, DEPTH);
  ctx.fillStyle = 'rgba(232, 40, 60, 0.55)';
  for (let x = 0; x < BOARD_WIDTH; x += CHECK * 2) ctx.fillRect(x, 0, CHECK, DEPTH);
  for (let y = 0; y < DEPTH; y += CHECK * 2) ctx.fillRect(0, y, BOARD_WIDTH, CHECK);
  const light = ctx.createLinearGradient(0, 0, 0, DEPTH);
  light.addColorStop(0, 'rgba(255,255,255,0.35)');
  light.addColorStop(1, 'rgba(120,20,30,0.25)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, BOARD_WIDTH, DEPTH);
}

function hem(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, 6);
  for (let x = 0; x <= BOARD_WIDTH; x += 16) ctx.quadraticCurveTo(x + 8, 0, x + 16, 6);
  ctx.lineTo(BOARD_WIDTH, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fillStyle = 'rgba(150, 20, 35, 0.35)';
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(0, 0, BOARD_WIDTH, 2);
}

function build(pixelRatio) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(BOARD_WIDTH * pixelRatio);
  canvas.height = Math.ceil(DEPTH * pixelRatio);
  const ctx = canvas.getContext('2d');
  ctx.scale(pixelRatio, pixelRatio);
  ctx.beginPath();
  ctx.roundRect(0, 0, BOARD_WIDTH, DEPTH, [10, 10, 18, 18]);
  ctx.clip();
  cloth(ctx);
  hem(ctx);
  return { canvas, pixelRatio };
}

export function drawTable(ctx, pixelRatio) {
  const shadow = ctx.createLinearGradient(0, TOP - 14, 0, TOP);
  shadow.addColorStop(0, 'rgba(0, 50, 0, 0)');
  shadow.addColorStop(1, 'rgba(0, 50, 0, 0.25)');
  ctx.fillStyle = shadow;
  ctx.fillRect(0, TOP - 14, BOARD_WIDTH, 14);
  if (!cache || cache.pixelRatio !== pixelRatio) cache = build(pixelRatio);
  ctx.drawImage(cache.canvas, 0, TOP, BOARD_WIDTH, DEPTH);
}
