# Despliegue

Destino: `/var/www/djl.com.es/bubble` → https://djl.com.es/bubble/

**Regla:** ningún comando toca nada fuera de esa carpeta. Todos los comandos van
dentro de `( ... )` para que un error no cierre tu sesión SSH.

## Primera instalación (la carpeta aún no existe)

```bash
( set -e
  D=/var/www/djl.com.es/bubble
  [ -d /var/www/djl.com.es ] || { echo "No existe /var/www/djl.com.es"; exit 1; }
  [ -e "$D" ] && { echo "$D ya existe: no toco nada"; exit 1; }
  git clone https://github.com/DavidJLlanes/KookyeCatBubble.git "$D"
  chown -R --reference=/var/www/djl.com.es "$D"
  echo "OK: $(git -C "$D" log -1 --oneline)"
)
```

## Actualizar (cada fase)

```bash
( set -e
  D=/var/www/djl.com.es/bubble
  [ -d "$D/.git" ] || { echo "$D no es el repo del juego"; exit 1; }
  git -c safe.directory="$D" -C "$D" pull --ff-only
  chown -R --reference=/var/www/djl.com.es "$D"
  echo "OK: $(git -c safe.directory="$D" -C "$D" log -1 --oneline)"
)
```

`chown --reference` copia el dueño de la carpeta del dominio, pero solo lo aplica a `bubble`.
