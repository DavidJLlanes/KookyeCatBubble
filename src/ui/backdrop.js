// Burbujas decorativas que suben por el fondo (posiciones fijas por semilla).
import { createRng } from '../core/rng.js';

const COUNT = 12;

export function fillBackdrop(container) {
  const rng = createRng(20261215);
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < COUNT; i++) {
    const bubble = document.createElement('span');
    const size = 2 + rng() * 6;
    bubble.className = 'float-bubble';
    bubble.style.width = `${size}vmax`;
    bubble.style.height = `${size}vmax`;
    bubble.style.left = `${rng() * 100}%`;
    bubble.style.animationDuration = `${18 + rng() * 22}s`;
    bubble.style.animationDelay = `${-rng() * 40}s`;
    fragment.append(bubble);
  }
  container.append(fragment);
}
