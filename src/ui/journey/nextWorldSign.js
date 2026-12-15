// Cartel de cristal al final del camino con el siguiente mundo.
import { WORLDS_META } from '../../config/worlds.js';

export function createNextWorldSign(worldIndex) {
  const next = WORLDS_META[worldIndex + 1];
  const sign = document.createElement('div');
  sign.className = 'next-world panel';
  if (!next) {
    sign.innerHTML = '<span class="next-world-label">Fin del Viaje</span><strong>¡Has comido de todo!</strong>';
    return sign;
  }
  const status = next.available ? 'Desbloquea el nivel 30' : 'Muy pronto';
  sign.innerHTML = `<span class="next-world-label">Mundo ${worldIndex + 2}</span><strong>${next.name}</strong><span class="next-world-status">${status}</span>`;
  return sign;
}
