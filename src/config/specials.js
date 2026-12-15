// Bolas especiales (Fase 4). Códigos de patrón:
// · Helado: la letra de la comida en MAYÚSCULA (R, Y, O, B, G, P) es esa
//   comida congelada. No casa con nada hasta que revienta algo a su lado.
// · Queso `q`: bloque que no casa nunca. Sale soltándolo o con picante.
// · Picante `h`: explota (radio 1) si revienta algo a su lado o si una bola
//   se pega a él. Hace estallar en cadena a otros picantes.
// · Azúcar `w`: bola arcoíris que se gana al llenar la barriga. Se convierte
//   en la comida vecina que forme el grupo más grande.
import { isFoodCode } from './foods.js';

export const CHEESE = 'q';
export const CHILI = 'h';
export const RAINBOW = 'w';

export const isFrozen = (code) => typeof code === 'string' && code !== code.toLowerCase() && isFoodCode(code.toLowerCase());
export const thawed = (code) => code.toLowerCase();
// Comida que queda por comer (la congelada también cuenta).
export const isEdibleCode = (code) => isFoodCode(code) || isFrozen(code);

export const isSpecialCode = (code) => code === CHEESE || code === CHILI || isFrozen(code);

// Tinte para partículas y efectos.
export const SPECIAL_TINTS = Object.freeze({
  [CHEESE]: '#ffc93a',
  [CHILI]: '#ff3b1f',
  [RAINBOW]: '#ff6ad5',
  ice: '#bfeaff',
});

// Primera vez que aparece cada especial: aviso en el cartel del nivel.
export const SPECIAL_TIPS = Object.freeze({
  ice: 'Nuevo: helado. Revienta comida a su lado para descongelarlo.',
  cheese: 'Nuevo: queso. No se come: suéltalo o hazlo volar con picante.',
  chili: 'Nuevo: picante. Pega una bola a su lado y ¡bum!',
  rainbow: 'Llena la barriga y Suki te dará una bola de azúcar arcoíris.',
  boss: '¡Jefe! Revienta comida pegada al plato para quitarle vida. Cada 3 disparos sirve más comida.',
});
