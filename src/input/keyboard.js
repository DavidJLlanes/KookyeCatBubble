// Teclado: flechas o A/D para girar (se mantienen), disparar y cambiar bola.
const LEFT = new Set(['ArrowLeft', 'KeyA']);
const RIGHT = new Set(['ArrowRight', 'KeyD']);
const FIRE = new Set(['Space', 'ArrowUp', 'KeyW', 'Enter']);
const SWAP = new Set(['KeyX', 'ArrowDown', 'KeyS']);

export function bindKeyboard(target, { isActive, fire, swap }) {
  const held = { left: false, right: false };

  target.addEventListener('keydown', (e) => {
    if (!isActive()) return;
    if (LEFT.has(e.code)) held.left = true;
    else if (RIGHT.has(e.code)) held.right = true;
    else if (FIRE.has(e.code) && !e.repeat) fire();
    else if (SWAP.has(e.code) && !e.repeat) swap();
    else return;
    e.preventDefault();
  });

  target.addEventListener('keyup', (e) => {
    if (LEFT.has(e.code)) held.left = false;
    if (RIGHT.has(e.code)) held.right = false;
  });

  target.addEventListener('blur', () => {
    held.left = false;
    held.right = false;
  });

  return held;
}
