# Suki Bubbles — reglas del proyecto

Juego *bubble shooter* de comida protagonizado por Suki (gato exótico naranja y blanco)
y sus variantes de color. Repo `KookyeCatBubble`, nombre del juego **Suki Bubbles**.

## Reglas obligatorias

1. **No tocar nada fuera de `/var/www/djl.com.es/bubble`.** El dominio `djl.com.es`
   aloja muchos otros proyectos. Ningún comando puede crear, modificar ni borrar
   archivos fuera de esa carpeta. Nada de `rm -rf` con variables o rutas padre, nada de
   `rsync --delete`, nada de editar el `server` de Nginx del dominio. Si algo de Nginx
   hiciera falta, se propone un bloque `location /bubble/` para que David lo revise.
2. **Al final de cada acción**, dar el comando de despliegue (ver `docs/DEPLOY.md`).
3. **Organización perfecta para no refactorizar**: archivos pequeños (idealmente
   menos de ~120 líneas), una responsabilidad por archivo, carpetas por dominio.
4. **Estilo visual: juego móvil AAA** (referencia: Snoopy POP!, Royal Match).
   Colores intensos, botones con bisel y canto, paneles crema con marco dorado,
   texto blanco con borde grueso, escenario ilustrado por mundo. Nada de
   contornos negros gruesos en los personajes: contornos cálidos y sombreado.
5. **Todo por código**: sin imágenes externas. Gatos, comida, fondos y sonido se
   generan con Canvas, CSS, SVG en línea y Web Audio. Única excepción: la fuente
   Nunito (OFL) incluida en `assets/fonts/`, sin peticiones a terceros.
   Los iconos de la app (`assets/icons/`, `favicon.ico`) son PNG exportados del
   dibujo de `src/render/appIcon.js` con `node tools/make-icons.mjs`: si cambia
   el icono, se cambia ese archivo y se vuelven a exportar todos.
6. **Rutas relativas siempre** (`./src/...`): el juego vive en el subpath `/bubble/`.
7. **Vanilla JS con módulos ES nativos**, sin dependencias ni paso de build.

## Capas (de dentro afuera)

- `src/config` datos puros (constantes, comidas, gatos, mundos).
- `src/core` lógica pura del tablero: sin DOM, testeable en Node.
- `src/levels` datos de niveles en texto y su parser.
- `src/game` estado de partida y reglas (sin DOM).
- `src/journey` progreso del Viaje y diseño del mapa (sin DOM).
- `src/achievements` logros: contadores y medallas ganadas (sin DOM).
- `src/storage` acceso seguro a localStorage (clave `suki-bubbles:*`).
- `src/render` dibujo en Canvas (lee el estado, nunca lo cambia).
- `src/input` teclado y puntero → acciones.
- `src/ui` pantallas DOM (botones, paneles y barra con relieve).
- `src/audio` sonido con Web Audio (música y efectos sintetizados).
- `src/app` une todo (sesión, bucle y sonido).

`core`, `levels`, `game`, `journey` y `achievements` no pueden importar de `render`, `input`, `ui` ni `app`.

## Comandos

- `npm start` → http://localhost:8000
- `npm test` → tests de `core`, `levels`, `game` y `journey`
- `node tools/balance.js [partidas]` → un bot juega todos los niveles y muestra
  % de victorias y disparos frente al par. Pásalo al crear o cambiar niveles
  (`node tools/balance.js 10 3` prueba solo el Mundo 3).
