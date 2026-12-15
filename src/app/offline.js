// Registra el service worker y le pasa todo lo que ha cargado la página
// (módulos, estilos, fuente, iconos) para que el juego abra sin internet.
export function enableOffline() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  const send = () => navigator.serviceWorker.ready.then((registration) => {
    const urls = [location.href.split('#')[0], ...performance.getEntriesByType('resource').map((e) => e.name)];
    registration.active?.postMessage({ type: 'cache', urls });
  }).catch(() => {});
  if (document.readyState === 'complete') send();
  else window.addEventListener('load', send, { once: true });
}
