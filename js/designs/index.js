// Rekkefølgen her er rekkefølgen i sylinderen. Legg til et nytt design ved å
// lage en fil etter samme mønster og importere den her. Egne sider kommer
// etter de faste designene.

import piksel from './piksel.js';
import nordlys from './nordlys.js';
import konsoll from './konsoll.js';
import plast from './plast.js';
import krom from './krom.js';
import betong from './betong.js';
import papir from './papir.js';
import mose from './mose.js';
import raster from './raster.js';
import samling from './samling.js';
import kvittering from './kvittering.js';
import atlas from './atlas.js';
import { listCustom, isCustomId, makeCustomDesign } from './custom.js';

export const DESIGNS = [piksel, nordlys, kvittering, konsoll, plast, krom, atlas, betong, papir, mose, raster, samling];

const customCache = new Map();
function custom(id) {
  if (!customCache.has(id)) customCache.set(id, makeCustomDesign(id));
  return customCache.get(id);
}

export const allDesigns = () => [...DESIGNS, ...listCustom().map(custom)];

export const byId = (id) => DESIGNS.find((d) => d.id === id) || (isCustomId(id) ? custom(id) : undefined);
