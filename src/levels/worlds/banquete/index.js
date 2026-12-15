// Mundo 10 · Banquete final: 30 niveles repartidos en tres archivos de 10.
import part1 from './part1.js';
import part2 from './part2.js';
import part3 from './part3.js';

export default {
  id: 'banquete',
  name: 'Banquete final',
  levels: [...part1, ...part2, ...part3],
};
