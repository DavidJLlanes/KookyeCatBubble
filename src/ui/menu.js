// Menú principal con Suki animada.
import { qs, onAction, setText } from './dom.js';
import { CATS, DEFAULT_CAT } from '../config/cats.js';
import { drawCat } from '../render/cat/drawCat.js';

const SIZE = 240;

export function createMenu({ onPlay }) {
  const root = qs('#screen-menu');
  const canvas = qs('#menu-cat');
  const ctx = canvas.getContext('2d');
  let raf = 0;

  onAction(root, 'play', onPlay);

  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now) => {
    const t = now / 1000;
    ctx.clearRect(0, 0, SIZE, SIZE);
    drawCat(ctx, {
      x: 108,
      y: 228,
      size: 190,
      palette: CATS[DEFAULT_CAT],
      mood: Math.sin(t * 0.5) > 0.85 ? 'happy' : 'idle',
      look: { x: Math.sin(t * 0.8) * 0.7, y: Math.cos(t * 0.6) * 0.3 },
      time: t,
    });
    raf = requestAnimationFrame(frame);
  };

  const starsLabel = qs('#menu-stars');

  return {
    start(stars, maxStars) {
      setText(starsLabel, `★ ${stars} de ${maxStars}`);
      fit();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
    },
  };
}
