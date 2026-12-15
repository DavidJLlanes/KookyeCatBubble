// Service worker mínimo: permite instalar Suki Bubbles como app (PWA).
// De momento todo va a la red; el modo sin conexión llegará en la Fase 8.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
