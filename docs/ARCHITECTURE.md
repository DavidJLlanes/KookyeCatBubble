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
    cats.js                Paletas de gatos (Suki y variantes)
    worlds.js              Los 10 mundos
    themes.js              Paleta del escenario de cada mundo
  core/                    Lógica pura del tablero (sin DOM)
    hexGrid.js             Celdas, centros y vecinos de la rejilla
    board.js               Crear y recorrer el tablero
    matcher.js             Grupo del mismo tipo
    floating.js            Bolas desenganchadas del techo
    collision.js           Contacto y celda donde se engancha
    shot.js                Movimiento del disparo con rebote
    aimTrace.js            Trayectoria de la guía de puntería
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
    rules.js · scoring.js · mood.js · foodPicker.js
  journey/                 Progreso del Viaje (sin DOM)
    progress.js            Récords, desbloqueo, estrellas, nivel actual
    sanitize.js            Limpia datos guardados rotos o antiguos
    mapLayout.js           Posición de cada nivel en el mapa
  storage/                 localStorage seguro
    jsonStore.js · progressStore.js
  render/                  Canvas: lee el estado, nunca lo modifica
    view.js                Tamaño, DPR y coordenadas
    scene.js               Orden de dibujo
    sprites.js             Caché de bolas pre-renderizadas
    bubble.js              Una bola de comida
    foods/                 Un icono de comida por archivo
    cat/                   Gato por partes, sombreado, pedestal y patrones de pelaje
    scenery/               Escenario ilustrado: cielo, sol, nubes, colinas
    table.js               Mesa de picnic con mantel de cuadros (cacheada)
    playfield.js · board.js · launcher.js · aimGuide.js · effects.js · next.js · suki.js
  input/                   Teclado y puntero → acciones
  ui/                      Pantallas DOM de cristal
    journey/               Mapa: nodos, camino SVG, decoración, cartel del siguiente mundo
    menu.js · hud.js · result.js · resultCat.js · levelBanner.js
    backdrop.js (escenario animado a 30 fps) · gameLayout.js · screens.js · dom.js
  app/                     Une las piezas
    session.js · loop.js · flow.js (navegación) · progressService.js
  audio/ unlocks/ achievements/   Reservadas para fases siguientes
tests/                     node:test sobre core, levels y game
tools/serve.js             Servidor local sin dependencias
tools/balance.js           Bot que juega todos los niveles (equilibrado)
docs/                      Esta documentación
```

## Reglas de dependencia

`config` ← `core` ← `levels` ← `game` / `journey` ← `storage` ← (`render`, `input`, `ui`) ← `app` ← `main.js`

Las capas internas nunca importan de las externas. Así la lógica se prueba en Node
y el dibujo se puede cambiar sin tocar las reglas.

## Coordenadas

El juego trabaja en un espacio lógico fijo de 320 × 540 unidades. `render/view.js`
lo escala al tamaño de pantalla y a la densidad de píxeles.
