// Logros: cada uno mira un dato (`stat`) y se gana al llegar a `goal`.
// `icon` elige el dibujo de la medalla y `tier` su metal.
export const ACHIEVEMENTS = Object.freeze([
  { id: 'first-win', name: 'Primer bocado', desc: 'Supera tu primer nivel', stat: 'wins', goal: 1, icon: 'spoon', tier: 'bronze' },
  { id: 'three-stars', name: '¡Perfecto!', desc: 'Consigue 3 estrellas en un nivel', stat: 'threeStars', goal: 1, icon: 'star', tier: 'bronze' },
  { id: 'honors', name: 'Matrícula de honor', desc: '3 estrellas en 50 niveles', stat: 'threeStars', goal: 50, icon: 'star', tier: 'silver' },
  { id: 'stars-100', name: 'Cielo estrellado', desc: 'Reúne 100 estrellas', stat: 'stars', goal: 100, icon: 'star', tier: 'bronze' },
  { id: 'stars-450', name: 'Constelación', desc: 'Reúne 450 estrellas', stat: 'stars', goal: 450, icon: 'star', tier: 'silver' },
  { id: 'stars-900', name: 'Galaxia de sabores', desc: 'Reúne las 900 estrellas', stat: 'stars', goal: 900, icon: 'star', tier: 'gold' },
  { id: 'boss-1', name: 'Cazajefes', desc: 'Vence a tu primer jefe', stat: 'bosses', goal: 1, icon: 'crown', tier: 'bronze' },
  { id: 'boss-5', name: 'Medio mundo', desc: 'Vence a 5 jefes', stat: 'bosses', goal: 5, icon: 'crown', tier: 'silver' },
  { id: 'boss-10', name: 'Fin del Viaje', desc: 'Vence a los 10 jefes', stat: 'bosses', goal: 10, icon: 'crown', tier: 'gold' },
  { id: 'perfect-world', name: 'Mundo perfecto', desc: '3 estrellas en los 30 niveles de un mundo', stat: 'perfectWorlds', goal: 1, icon: 'crown', tier: 'gold' },
  { id: 'kittens-10', name: 'Niñera', desc: 'Da de comer a 10 gatitos', stat: 'kittens', goal: 10, icon: 'paw', tier: 'bronze' },
  { id: 'kittens-100', name: 'Familia numerosa', desc: 'Da de comer a 100 gatitos', stat: 'kittens', goal: 100, icon: 'paw', tier: 'silver' },
  { id: 'belly-1', name: '¡Qué llenita!', desc: 'Llena la barriga de Suki', stat: 'bellies', goal: 1, icon: 'heart', tier: 'bronze' },
  { id: 'belly-50', name: 'Gran glotona', desc: 'Llena la barriga 50 veces', stat: 'bellies', goal: 50, icon: 'heart', tier: 'gold' },
  { id: 'all-cats', name: 'Coleccionista', desc: 'Desbloquea los 7 gatos', stat: 'cats', goal: 7, icon: 'paw', tier: 'gold' },
  { id: 'games-100', name: 'Jugona', desc: 'Juega 100 partidas', stat: 'games', goal: 100, icon: 'spoon', tier: 'silver' },
]);
