// Portada: el gato elegido sobre su pedestal con burbujas de comida flotando alrededor.
import { qs, onAction, setText } from './dom.js';
import { drawCat } from '../render/cat/drawCat.js';
import { drawPedestal } from '../render/cat/pedestal.js';
import { drawBubbleSprite } from '../render/sprites.js';
import { gameMaxDpr } from '../render/quality.js';

const W = 320;
const H = 288;
// Cada bola queda entera dentro del lienzo aun en lo más alto de su vaivén.
const ORBIT = [
  { code: 'r', x: 52, y: 70, s: 0.95, phase: 0 },
  { code: 'y', x: 268, y: 58, s: 1.05, phase: 1.3 },
  { code: 'b', x: 34, y: 168, s: 0.8, phase: 2.4 },
  { code: 'g', x: 290, y: 160, s: 0.85, phase: 3.1 },
  { code: 'p', x: 92, y: 32, s: 0.65, phase: 4.2 },
  { code: 'o', x: 232, y: 32, s: 0.7, phase: 5 },
];

export function createMenu({ onPlay, onCats, onSettings, onAchievements, onShow, getPalette }) {
  const root = qs('#screen-menu');
  const canvas = qs('#menu-cat');
  const ctx = canvas.getContext('2d');
  const starsLabel = qs('#menu-stars');
  let raf = 0;
  let palette = getPalette();
  let dpr = 1;

  onAction(root, 'play', onPlay);
  onAction(root, 'cats', onCats);
  onAction(root, 'settings', onSettings);
  onAction(root, 'achievements', onAchievements);

  const fit = () => {
    dpr = Math.min(window.devicePixelRatio || 1, gameMaxDpr()) * (canvas.clientWidth / W || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  };

  const frame = (now) => {
    const t = now / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const b of ORBIT) {
      const bob = Math.sin(t * 1.1 + b.phase) * 7;
      drawBubbleSprite(ctx, b.code, b.x, b.y + bob, dpr * 1.2, b.s * 1.2);
    }
    drawPedestal(ctx, W / 2, H - 22, 190, { w: W, h: H });
    drawCat(ctx, {
      x: W / 2 - 8,
      y: H - 24,
      size: 210,
      palette,
      mood: Math.sin(t * 0.5) > 0.85 ? 'happy' : 'idle',
      look: { x: Math.sin(t * 0.8) * 0.7, y: Math.cos(t * 0.6) * 0.3 },
      time: t,
    });
    raf = requestAnimationFrame(frame);
  };

  return {
    start(stars, maxStars) {
      setText(starsLabel, `${stars} de ${maxStars}`);
      palette = getPalette();
      onShow?.();
      fit();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
    },
  };
}
