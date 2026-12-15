// Registro de pelajes. Para añadir uno:
// crear su archivo con { head, body, earColor, tailColor, pawColor } y sumarlo aquí.
import { bicolor } from './bicolor.js';
import { solid } from './solid.js';
import { tabby } from './tabby.js';
import { calico } from './calico.js';
import { siamese } from './siamese.js';

export const PATTERNS = Object.freeze({ bicolor, solid, tabby, calico, siamese });
