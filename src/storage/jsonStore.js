// Lectura y escritura JSON segura. El almacenamiento puede no existir o fallar
// (modo privado, cuota llena): nunca debe romper el juego.
export function createJsonStore(storage) {
  return {
    read(key) {
      try {
        const text = storage?.getItem(key);
        return text ? JSON.parse(text) : null;
      } catch {
        return null;
      }
    },
    write(key, value) {
      if (!storage) return false;
      try {
        storage?.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
  };
}

export function browserStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}
