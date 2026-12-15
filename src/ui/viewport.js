// Alto real de la pantalla. En iPhone, con el juego instalado en la pantalla
// de inicio y la barra de estado translúcida, el viewport se queda corto por
// abajo (lo que mide la barra de estado): ahí se usa el alto de la pantalla.
const standalone = () =>
  window.navigator.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches;

export function viewportHeight() {
  const inner = window.innerHeight;
  const portrait = window.innerWidth < window.innerHeight;
  if (standalone() && portrait && window.screen?.height > inner) return window.screen.height;
  return inner;
}

// Publica el alto como --app-h para que el CSS lo use en lugar de 100dvh.
export function trackViewport(onChange) {
  const apply = () => {
    document.documentElement.style.setProperty('--app-h', `${viewportHeight()}px`);
    onChange?.();
  };
  apply();
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', apply);
  return apply;
}
