# Arquitectura

```
index.html                 Entrada única (rutas relativas)
assets/fonts/              Nunito variable (OFL) — única excepción a «todo por código»
styles/                    Un CSS por área de interfaz
  fonts.css                @font-face de Nunito
  tokens.css               Colores de botones, paneles y barra
  base.css · layout.css    Reset, pantallas y lienzo del escenario
  text.css                 Texto con borde grueso (.outlined)
  buttons.css              Botones con bisel y canto (.btn verde/naranja/rojo/azul)
  panels.css               Panel crema con marco dorado, barra azul, cinta, chip
  hud.css · menu.css · journey.css · banner.css · modal.css
src/
  main.js                  Arranque: crea vista, sesión, entrada y UI
  config/                  Datos puros
    game.js                Medidas del tablero, velocidades, tiempos
    foods.js               Comidas (código, nombre, tinte, icono)
    menus.js               Dibujo de cada comida según el mundo (Pastelería...)
    cats.js                Paletas de gatos (Suki y variantes)
    worlds.js              Los 10 mundos
    themes.js              Paleta del escenario de cada mundo
    diners.js              Gatitos comensales (códigos 1, 2, 3)
    belly.js               Pesos, capacidad y premio de la barriga
    specials.js            Helado, queso, picante y azúcar: códigos y consejos
    bosses.js              Jefes: vida, ritmo de servir y colores
  core/                    Lógica pura del tablero (sin DOM)
    hexGrid.js             Celdas, centros y vecinos de la rejilla
    board.js               Crear y recorrer el tablero
    matcher.js             Grupo del mismo tipo
    floating.js            Bolas desenganchadas del techo
    collision.js           Contacto y celda donde se engancha
    shot.js                Movimiento del disparo con rebote
    aimTrace.js            Trayectoria de la guía de puntería
    specials.js            Vecinos, elección del azúcar y explosión en cadena
    resolve.js             Resuelve un disparo enganchado (lo usan juego y bot)
    serve.js               Huecos donde el jefe sirve comida
    rng.js                 Aleatorio con semilla
  levels/                  Niveles como texto
    parse.js               Texto → tablero (con validación)
    par.js                 Par automático si el nivel no lo fija
    index.js               Acceso a mundos y niveles
    worlds/<mundo>/        index.js + niveles en archivos de 10
  game/                    Partida (sin DOM)
    state.js               Estado inicial
    actions.js             Apuntar, disparar, cambiar bola
    landing.js             Qué pasa al engancharse una bola
    update.js              Paso de simulación
    effects.js             Estallidos, caídas, partículas, textos y sacudida
    feedback.js            Qué celebrar en cada jugada
    outcome.js             Animaciones y avisos de lo que resolvió el disparo
    boss.js                Jefe: daño, servir comida y derrota
    kittens.js             Gatitos: a quién dar de comer y cuándo
    belly.js               Barriga de Suki
    events.js              Avisos de la partida (para el sonido)
    rules.js · scoring.js · mood.js · foodPicker.js
  journey/                 Progreso del Viaje y retos por enlace (sin DOM)
    progress.js            Récords, desbloqueo, estrellas, nivel actual
    sanitize.js            Limpia datos guardados rotos o antiguos
    mapLayout.js           Posición de cada nivel en el mapa
    cats.js                Gatos desbloqueados por estrellas totales
    worlds.js              Mundos abiertos, mundo actual y nivel siguiente
  storage/                 localStorage seguro
    jsonStore.js · progressStore.js · settingsStore.js (música, efectos y calidad) · statsStore.js (contadores de logros) · catStore.js (gato elegido)
  render/                  Canvas: lee el estado, nunca lo modifica
    view.js                Tamaño, DPR y coordenadas
    quality.js             Calidad gráfica elegida (densidad máxima y fps del fondo)
    scene.js               Orden de dibujo
    sprites.js             Caché de bolas pre-renderizadas
    bubble.js              Una bola de comida
    foods/                 Un icono de comida por archivo
    foodSet.js             Qué menú se dibuja ahora (mundo actual)
    appIcon.js             Icono de la app (favicon, iPhone, Android, PWA)
    cat/                   Gato por partes, solo cabeza, sombreado, pedestal y pelajes
                           (bicolor, liso, atigrado, calicó y siamés)
    kittenBubble.js        Burbuja de gatito · diners.js gatitos que se van
    specialBubble.js       Bolas especiales · specials/ iconos (queso, guindilla, caramelo, hielo)
    boss/                  Jefes: bounds.js (dónde está) e index.js elige el dibujo (tortiton.js, reina.js, atun.js, copon.js, pizzone.js, botillo.js, bao.js, tacoloco.js, osito.js, chef.js)
    belly.js               Tubo de la barriga
    scenery/               Escenario ilustrado: cielo, sol, nubes, colinas
    table.js               Mesa de picnic con mantel de cuadros (cacheada)
    playfield.js · board.js · launcher.js · aimGuide.js · effects.js · next.js · suki.js
  input/                   Teclado y puntero → acciones
  ui/                      Pantallas DOM de cristal
    journey/               Mapa: nodos, camino SVG, decoración, cartel del siguiente mundo
    cats/                  Pantalla «Gatos»: tarjetas y retratos (silueta si está bloqueado)
    achievements/          Pantalla «Logros» y medallas en SVG
    settings/              Pantalla «Ajustes» y aviso de si ya se puede jugar sin conexión
    menu.js · hud.js · result.js · resultCat.js · levelBanner.js · soundToggles.js
    backdrop.js (escenario animado a 30 fps) · gameLayout.js · screens.js · dom.js
  app/                     Une las piezas
    session.js · loop.js · flow.js (navegación) · progressService.js · catService.js · settingsService.js · achievementService.js · challengeService.js (retos por enlace) · offline.js (service worker)
    sound.js               Avisos de la partida → efectos; música por pantalla
  audio/                   Web Audio, todo sintetizado
    engine.js              AudioContext al primer toque, buses de música y efectos
    synth.js · notes.js    Tono con envolvente, ruido, nombres de nota
    sfx.js                 Recetas de cada efecto
    music.js · tracks.js   Secuenciador y melodías propias en bucle
  achievements/            Logros (sin DOM): contadores, datos de medida y cuáles se acaban de ganar
tests/                     node:test sobre core, levels y game
tools/serve.js             Servidor local sin dependencias
tools/balance.js           Bot que juega todos los niveles (equilibrado)
docs/                      Esta documentación
```

## Reglas de dependencia

`config` ← `core` ← `levels` ← `game` / `journey` ← `storage` ← (`render`, `input`, `ui`, `audio`) ← `app` ← `main.js`

La partida no llama al sonido: apunta avisos en `state.events` y `app/sound.js`
los recoge en cada paso.

Las capas internas nunca importan de las externas. Así la lógica se prueba en Node
y el dibujo se puede cambiar sin tocar las reglas.

## Coordenadas

El juego trabaja en un espacio lógico fijo de 320 × 540 unidades. `render/view.js`
lo escala al tamaño de pantalla y a la densidad de píxeles.
