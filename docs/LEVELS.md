# Formato de niveles

Cada mundo es un archivo en `src/levels/worlds/`. Un nivel es un objeto:

```js
{
  name: 'Primer bocado',
  par: 12,            // disparos máximos para 3 estrellas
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

El parser comprueba el número de celdas por fila y que cada código exista.
