# Formato de niveles

Cada mundo es una carpeta en `src/levels/worlds/` con un `index.js` y los niveles
en archivos de 10 (`part1.js`, `part2.js`...). Un nivel es un objeto:

```js
{
  name: 'Primer bocado',
  par: 12,            // opcional: disparos para 3 estrellas (si falta: bolas / 2,4)
  ceilingEvery: 10,   // disparos antes de que baje el techo
  pattern: [
    'r r y y b b r r',  // filas pares: 8 celdas
    ' r y y b b r r',   // filas impares: 7 celdas (desplazadas)
  ],
}
```

Los espacios solo sirven para verlo alineado; se ignoran. `.` es una celda vacía.

## Códigos de comida (Mundo 1, Desayuno)

| Código | Comida | Tinte |
| --- | --- | --- |
| `r` | Fresa | rojo |
| `y` | Huevo frito | amarillo |
| `o` | Tostada | naranja |
| `b` | Arándano | azul |
| `g` | Kiwi | verde |
| `p` | Uvas | morado |

## Gatitos comensales

| Código | Gatito |
| --- | --- |
| `1` | Gris (Niebla) |
| `2` | Negro (Regaliz) |
| `3` | Crema (Natilla) |

Un nivel con gatitos se gana al darles de comer a todos (reventando comida a su
lado o soltándolos), sin limpiar la mesa. Colócalos en las filas 0–1, rodeados
de comida, para que haya que abrirse paso; y fija `par` a mano (el automático
cuenta toda la mesa). El bot los prioriza.

El parser comprueba el número de celdas por fila y que cada código exista.

## Bolas especiales

| Código | Especial | Cómo funciona |
| --- | --- | --- |
| `R` `Y` `O` `B` `G` `P` | Helado | Comida congelada: no casa hasta que revienta algo a su lado |
| `q` | Queso | No se come nunca; cae si se suelta o vuela con picante |
| `h` | Picante | Explota (radio 1, en cadena) al pegarle una bola o reventar algo a su lado |

El azúcar arcoíris no va en los patrones: es el premio de la barriga llena.
Para que un nivel presente una especial, añade `intro: 'ice' | 'cheese' | 'chili' | 'rainbow'`
y el cartel de inicio mostrará el consejo de `config/specials.js`.

Para ganar basta con que no quede comida (ni congelada): el queso y el picante que
sobren no cuentan. El par automático tampoco los cuenta.

## Jefes

Un nivel de jefe lleva `boss: 'tortiton'` (ver `config/bosses.js`) y marca con `X`
las celdas que ocupa el plato, pegadas al techo. Se gana al dejarlo sin vida.
Añade `intro: 'boss'` para el consejo del cartel.

## Equilibrado

```bash
node tools/balance.js 10
```

Un bot con puntería perfecta juega cada nivel 10 veces. Reglas de diseño:

- El bot debe ganar el 100 % salvo en el nivel final del mundo (≥ 90 %).
- Sus disparos medios deben quedar por debajo del par (una persona necesitará más).
- Si gana en 2–4 disparos, el nivel tiene un marco de un solo color pegado al techo:
  partirlo en tramos de colores.
