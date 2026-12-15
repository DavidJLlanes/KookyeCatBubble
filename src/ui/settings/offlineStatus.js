// Texto de Ajustes que dice si el juego ya puede abrirse sin internet.
const READY = 'Listo: puedes jugar sin internet.';
const PENDING = 'Se prepara solo la primera vez que abres el juego con internet.';
const UNSUPPORTED = 'Este navegador no permite jugar sin internet.';

export async function offlineText() {
  if (!('serviceWorker' in navigator) || !globalThis.caches) return UNSUPPORTED;
  try {
    const names = await caches.keys();
    const ready = Boolean(navigator.serviceWorker.controller) && names.some((n) => n.startsWith('suki-bubbles-'));
    return ready ? READY : PENDING;
  } catch {
    return PENDING;
  }
}
