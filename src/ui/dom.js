// Ayudas mínimas para el DOM.
export const qs = (selector, root = document) => {
  const el = root.querySelector(selector);
  if (!el) throw new Error(`No existe ${selector}`);
  return el;
};

export const onAction = (root, action, handler) => {
  root.querySelectorAll(`[data-action="${action}"]`).forEach((el) => {
    el.addEventListener('click', handler);
  });
};

export function setText(el, value) {
  const text = String(value);
  if (el.textContent !== text) el.textContent = text;
}
