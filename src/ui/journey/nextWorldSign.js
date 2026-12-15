// Carteles de cristal del mapa: arriba el mundo siguiente (se pulsa para ir
// si ya está abierto) y abajo, desde el Mundo 2, el anterior.
import { WORLDS_META } from '../../config/worlds.js';

function sign(className, html, onGo) {
  const el = document.createElement(onGo ? 'button' : 'div');
  el.className = `world-sign panel ${className}`;
  el.innerHTML = html;
  if (onGo) {
    el.type = 'button';
    el.addEventListener('click', onGo);
  }
  return el;
}

export function createNextWorldSign(worldIndex, { open, onGo }) {
  const next = WORLDS_META[worldIndex + 1];
  if (!next) {
    return sign('next-world', '<span class="world-sign-label">Fin del Viaje</span><strong>¡Has comido de todo!</strong>');
  }
  const status = !next.available ? 'Muy pronto' : open ? '¡Vamos!' : `Supera el ${worldIndex + 1}-30`;
  const html = `<span class="world-sign-label">Mundo ${worldIndex + 2}</span><strong>${next.name}</strong><span class="world-sign-status">${status}</span>`;
  const el = sign('next-world', html, next.available && open ? onGo : null);
  el.classList.toggle('is-open', next.available && open);
  return el;
}

export function createPrevWorldSign(worldIndex, onGo) {
  const prev = WORLDS_META[worldIndex - 1];
  if (!prev) return null;
  const html = `<span class="world-sign-label">Mundo ${worldIndex}</span><strong>${prev.name}</strong><span class="world-sign-status">Volver</span>`;
  return sign('prev-world', html, onGo);
}
