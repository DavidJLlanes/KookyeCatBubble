# Hoja de ruta

## Fase 1 — Esqueleto y núcleo jugable ✅
- Estructura completa, documentación y reglas.
- Bubble shooter: rebote, enganche, grupos de 3, caídas y techo que baja.
- Suki dibujada por código, aparato lanzabolas, interfaz de cristal.
- Mundo 1 «Desayuno»: 5 niveles de prueba.

## Fase 2 — El Viaje ✅
- Mapa del mundo con camino de niveles y Suki avanzando.
- 30 niveles del Mundo 1, 1 a 3 estrellas por nivel, equilibrados con un bot.
- Guardado local del progreso, cartel de inicio de nivel y récords.

## Pasada premium ✅
- Tipografía Nunito, fondo de amanecer con burbujas y grano, cristal refinado.
- Bolas con volumen y sombra, vitrina, techo de caramelo, encimera de mármol.
- Lanzador con oro rosa y luces, Suki sombreada, partículas, puntos y combos.
- Portada con pedestal, mapa con cinta y niveles-joya, resultado con Suki y rayos.

## Estilo AAA ✅
- Referencia: Snoopy POP! y Royal Match.
- Escenario de picnic en un prado: cielo, sol con rayos, nubes, colinas, árboles.
- Bolas de caramelo saturadas, viga de madera, mantel de cuadros, lanzador de lunares.
- Suki redibujada: mofletes mullidos, ojos grandes con brillo, contorno cálido.
- Botones con bisel, paneles con marco dorado, barra azul con oro, cinta roja.

## Fase 3 — Barriga, gatitos y sonido ✅
- Barriga de Suki: tubo que se llena al comer (las que caen cuentan doble).
  Llenarla da +500; no cambia las estrellas.
- Gatitos comensales (gris, negro y crema) en 8 niveles: comen cuando revienta
  comida a su lado o se sueltan; el nivel se gana al alimentarlos a todos.
- Música propia (menú y partida) y efectos con Web Audio; botones de música y
  efectos en la portada que se recuerdan.
- Suki se sienta al lado del nivel actual en el mapa, sin tapar el siguiente.

## Fase 4 — Bolas especiales ✅
- Helado: comida congelada (mayúscula en el patrón); se descongela al reventar
  algo a su lado. Aparece en el 1-7.
- Queso (`q`): bloque que no se come; sale soltándolo o con picante. Desde el 1-11.
- Picante (`h`): explota en radio 1 al pegarle una bola o reventar algo a su
  lado, con reacción en cadena. Desde el 1-19.
- Azúcar arcoíris: premio de la barriga llena; se convierte en la comida vecina
  que forme el grupo más grande. Se presenta en el 1-4.
- Cartel con consejo la primera vez que sale cada una.
- `core/resolve.js` resuelve cada disparo para el juego y para el bot.

## Fase 5 — Jefes ✅
- El 1-30 es el jefe del Desayuno: **El Gran Tortitón**, una torre de tortitas
  con sirope y cara que ocupa las celdas `X` del patrón.
- Vida (18): cada bola reventada o explotada pegada al plato le quita 1. El
  picante no rompe el plato, pero lo que vuela a su lado cuenta.
- Cada 3 disparos sirve 3 bolas nuevas en huecos libres (nunca cerca de la línea).
- Al vencerlo, todo lo que queda se cae. Barra de vida en la barra superior,
  nodo rojo con corona en el mapa y sonidos propios.
- Para los próximos mundos: un dibujo nuevo en `render/boss/` y su entrada en
  `config/bosses.js`.

## Fase 6 — Gatos ✅
- Siete gatos: Suki (gratis), Niebla (10 ★), Natilla (20 ★), Regaliz (30 ★),
  Canela atigrada (45 ★), Galleta calicó (60 ★) y Moka siamés (75 ★).
  Las estrellas se suman en todo el Viaje.
- Pantalla «Gatos» desde la portada: los bloqueados salen en silueta con las
  estrellas que piden; el elegido se guarda en `suki-bubbles:cat`.
- El gato elegido sale en la portada, en el mapa, junto al aparato y en el
  resultado. Al desbloquear uno, el resultado avisa «¡Nuevo gato: …!».
- Para añadir un gato: paleta en `config/cats.js`, su umbral en `CAT_UNLOCKS`
  y, si hace falta, un pelaje nuevo en `render/cat/patterns/`.

## Fase 7 — Mundos 2 a 10 ✅
Pastelería, Pescadería, Heladería, Pizzería, Tapas de León, Dim sum, Tacos,
Golosinas y Banquete final.
- Base para varios mundos ✅: cada mundo tiene su menú (mismos colores y
  códigos, dibujos nuevos en `config/menus.js`), su escenario (`config/themes.js`)
  y su jefe. Un mundo se abre al completar el nivel 30 del anterior; el cartel
  de arriba del mapa lleva al siguiente y el de abajo al anterior. La portada
  suma las estrellas de todo el Viaje.
- Mundo 2 «Pastelería» ✅: cupcake, flan, cruasán, macaron, brazo gitano de
  té verde y dónut; cielo de algodón de azúcar; 30 niveles con helado, queso,
  picante y gatitos desde el principio, pares fijados con el bot; jefe
  **La Reina Tarta** en el 2-30 (22 de vida).
- Mundo 3 «Pescadería» ✅: gamba, limón, salmón, sardina, alga y pulpo; puerto
  con mar, veleros y playa; 30 niveles algo más difíciles; jefe
  **El Capitán Atún** en el 3-30 (24 de vida).
- Pantalla completa: el fondo cubre todo el iPhone con el juego instalado y,
  en móviles altos, la partida crece hacia abajo con más mesa.
- Mundo 4 «Heladería» ✅: cucurucho, polo, batido, sándwich de helado, mochi
  y copa; colinas de nieve, menta y fresa; 30 niveles; jefe **El Gran Copón**
  en el 4-30 (26 de vida).
- Mundo 5 «Pizzería» ✅: porción de pizza, ravioli, calzone, aceitunas,
  pimiento y berenjena; atardecer de la Toscana; 30 niveles; jefe
  **Don Pizzone** en el 5-30 (28 de vida).
- Mundo 6 «Tapas de León» ✅: chorizo, tortilla de patatas, croquetas,
  morcilla de León, pimientos de Padrón y cecina; páramo dorado; 30 niveles;
  jefe **El Botillo Bravo** en el 6-30 (30 de vida).
- Mundo 7 «Dim sum y ramen» ✅: ramen, huevo marinado, gyozas, tetera,
  vaporera de baos y dango; atardecer malva con cerezos; 30 niveles; jefe
  **El Gran Bao** en el 7-30 (32 de vida).
- Mundo 8 «Tacos» ✅: sandía, elote, burrito, frijoles, aguacate y cebolla
  morada; desierto con cactus; jefe El Taco Loco (34 golpes) en el 8-30.
- Mundo 9 «Golosinas» ✅: corazón de gominola, caramelo, osito, piruleta,
  gusanito y bombón; colinas de nata con piruletas; jefe El Osito Gigante
  (36 golpes) en el 9-30.
- Mundo 10 «Banquete final» ✅: langosta, paella, pavo asado, tarta de
  arándanos, ensalada y copa de mosto; jardines de palacio al atardecer;
  jefe final El Chef Supremo (38 golpes) en el 10-30. El cartel de arriba
  del mapa anuncia el fin del Viaje y lo celebra al superar el 10-30.
- Siguiente: Fase 8 (pulido).

Para añadir un mundo: carpeta en `levels/worlds/<id>/`, sumarlo a `WORLDS`,
`available: true` en `config/worlds.js`, menú en `config/menus.js`, iconos en
`render/foods/`, escenario en `config/themes.js` y jefe en `config/bosses.js` +
`render/boss/`.

## Iconos de la app ✅
Un único dibujo (`render/appIcon.js`: Suki en una burbuja sobre fondo rosa)
exportado con `node tools/make-icons.mjs` a favicon (ICO y PNG), iPhone
(apple-touch-icon 180), Android y PWA (192, 512 y adaptativo 512).
`manifest.webmanifest` y un service worker mínimo permiten instalar el juego.

## Fase 8 — Pulido ✅ (en tres entregas)
- Parte 1 ✅: juego sin conexión (`sw.js` guarda una copia de todo lo que
  carga la página; con internet siempre sirve la versión nueva) y pantalla
  «Ajustes» con música, efectos y calidad gráfica (Alta / Ahorro: menos
  densidad de píxeles y fondo a 8 fps).
- Parte 2 ✅: 16 logros con medallas de bronce, plata y oro (estrellas,
  jefes, mundos perfectos, gatitos, barrigas llenas, gatos, partidas). Botón
  trofeo en la portada y aviso «Logro: …» en el resultado.
- Parte 3 ✅: retos por enlace. Al ganar, «Retar a un amigo» comparte (o
  copia) `…/bubble/#reto=3-12-12340`. Quien lo abre ve «¡Te han retado!» y
  juega ese nivel; el resultado dice si superó el reto. Si el nivel aún está
  bloqueado para él, se juega pero no cuenta para su progreso.
