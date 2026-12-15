// Registro de iconos de comida: nombre del icono (config/foods.js) → función.
// Cada función dibuja centrada en (0, 0) con "radio" s.
import { drawStrawberry } from './strawberry.js';
import { drawEgg } from './egg.js';
import { drawToast } from './toast.js';
import { drawBlueberry } from './blueberry.js';
import { drawKiwi } from './kiwi.js';
import { drawGrapes } from './grapes.js';
import { drawCupcake } from './cupcake.js';
import { drawFlan } from './flan.js';
import { drawCroissant } from './croissant.js';
import { drawMacaron } from './macaron.js';
import { drawSwissRoll } from './swissroll.js';
import { drawDonut } from './donut.js';
import { drawShrimp } from './shrimp.js';
import { drawLemon } from './lemon.js';
import { drawSalmon } from './salmon.js';
import { drawSardine } from './sardine.js';
import { drawSeaweed } from './seaweed.js';
import { drawOctopus } from './octopus.js';
import { drawCone } from './cone.js';
import { drawPopsicle } from './popsicle.js';
import { drawMilkshake } from './milkshake.js';
import { drawIceSandwich } from './icesandwich.js';
import { drawMochi } from './mochi.js';
import { drawSundae } from './sundae.js';
import { drawPizza } from './pizza.js';
import { drawRavioli } from './ravioli.js';
import { drawCalzone } from './calzone.js';
import { drawOlive } from './olive.js';
import { drawPepper } from './pepper.js';
import { drawEggplant } from './eggplant.js';
import { drawChorizo } from './chorizo.js';
import { drawTortilla } from './tortilla.js';
import { drawCroquette } from './croquette.js';
import { drawMorcilla } from './morcilla.js';
import { drawPadron } from './padron.js';
import { drawCecina } from './cecina.js';
import { drawRamen } from './ramen.js';
import { drawAjitama } from './ajitama.js';
import { drawGyoza } from './gyoza.js';
import { drawTeapot } from './teapot.js';
import { drawSteamer } from './steamer.js';
import { drawDango } from './dango.js';
import { drawWatermelon } from './watermelon.js';
import { drawElote } from './elote.js';
import { drawBurrito } from './burrito.js';
import { drawBeans } from './beans.js';
import { drawAvocado } from './avocado.js';
import { drawOnion } from './onion.js';
import { SWEET_ICONS } from './sweets.js';
import { FEAST_ICONS } from './feast.js';

export const FOOD_ICONS = Object.freeze({
  strawberry: drawStrawberry,
  egg: drawEgg,
  toast: drawToast,
  blueberry: drawBlueberry,
  kiwi: drawKiwi,
  grapes: drawGrapes,
  cupcake: drawCupcake,
  flan: drawFlan,
  croissant: drawCroissant,
  macaron: drawMacaron,
  swissroll: drawSwissRoll,
  donut: drawDonut,
  shrimp: drawShrimp,
  lemon: drawLemon,
  salmon: drawSalmon,
  sardine: drawSardine,
  seaweed: drawSeaweed,
  octopus: drawOctopus,
  cone: drawCone,
  popsicle: drawPopsicle,
  milkshake: drawMilkshake,
  icesandwich: drawIceSandwich,
  mochi: drawMochi,
  sundae: drawSundae,
  pizza: drawPizza,
  ravioli: drawRavioli,
  calzone: drawCalzone,
  olive: drawOlive,
  pepper: drawPepper,
  eggplant: drawEggplant,
  chorizo: drawChorizo,
  tortilla: drawTortilla,
  croquette: drawCroquette,
  morcilla: drawMorcilla,
  padron: drawPadron,
  cecina: drawCecina,
  ramen: drawRamen,
  ajitama: drawAjitama,
  gyoza: drawGyoza,
  teapot: drawTeapot,
  steamer: drawSteamer,
  dango: drawDango,
  watermelon: drawWatermelon,
  elote: drawElote,
  burrito: drawBurrito,
  beans: drawBeans,
  avocado: drawAvocado,
  onion: drawOnion,
  ...SWEET_ICONS,
  ...FEAST_ICONS,
});
