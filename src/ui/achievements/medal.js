// Medalla en SVG: disco de metal (bronce, plata u oro) con su dibujo.
const METALS = {
  bronze: ['#ffc98a', '#c7742a', '#7a3a0a'],
  silver: ['#ffffff', '#aab4c8', '#55607a'],
  gold: ['#fff4a0', '#ffc21a', '#9a5a00'],
};

const ICONS = {
  star: '<path d="M24 11l3.8 7.8 8.6 1.2-6.2 6 1.5 8.5L24 30.5l-7.7 4 1.5-8.5-6.2-6 8.6-1.2z"/>',
  crown: '<path d="M12 31l-2-14 8 6 6-10 6 10 8-6-2 14z"/><rect x="12" y="32" width="24" height="4" rx="1.5"/>',
  paw: '<ellipse cx="24" cy="29" rx="7" ry="5.5"/><circle cx="15.5" cy="21" r="3"/><circle cx="21" cy="15.5" r="3"/><circle cx="27" cy="15.5" r="3"/><circle cx="32.5" cy="21" r="3"/>',
  heart: '<path d="M24 35s-11-6.5-11-14a6 6 0 0 1 11-3.3A6 6 0 0 1 35 21c0 7.5-11 14-11 14z"/>',
  spoon: '<ellipse cx="24" cy="17" rx="6" ry="7.5"/><rect x="22.2" y="22" width="3.6" height="15" rx="1.8"/>',
};

export function medalSvg(icon, tier, earned) {
  const [hi, mid, edge] = earned ? METALS[tier] : ['#eeeeee', '#c4c4c4', '#8a8a8a'];
  const id = `m-${tier}-${earned ? 1 : 0}`;
  return `<svg class="medal" viewBox="0 0 48 48" aria-hidden="true">
    <defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${mid}"/></radialGradient></defs>
    <circle cx="24" cy="24" r="21" fill="url(#${id})" stroke="${edge}" stroke-width="3"/>
    <circle cx="24" cy="24" r="16.5" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
    <g fill="${earned ? '#fff' : '#f4f4f4'}" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round">${ICONS[icon] ?? ICONS.star}</g>
  </svg>`;
}
