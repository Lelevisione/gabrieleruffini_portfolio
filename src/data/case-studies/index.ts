import type { ModularStudy } from './types';
import cli from './cli-language-center';
import cooking from './cooking-python';
import cronache from './cronache-del-segno';
import dicosa from './di-cosa-parla';
import shopping from './shopping-app';
import valentine from './valentine-app';
import display from './on-display';
import sei from './sei-versilia';
import alveare from './lalveare';
import enrico from './enrico-iv';
import sesso from './sesso-e-bugie';
import edipo from './edipo-re';
import troiane from './troiane';
import spazio from './spazio';
import oracle from './the-oracle';
import filters from './meta-ar-filters';
import bene from './per-il-tuo-bene';
import stone from './dialogues-in-stone';

// Slug del progetto -> corpo a moduli (ModularBody.astro).
export const MODULAR: Record<string, ModularStudy> = {
  'cli-language-center': cli,
  'cooking-python': cooking,
  'cronache-del-segno': cronache,
  'di-cosa-parla': dicosa,
  'shopping-app': shopping,
  'valentine-app': valentine,
  'on-display': display,
  'sei-versilia': sei,
  lalveare: alveare,
  'enrico-iv': enrico,
  'sesso-e-bugie': sesso,
  'edipo-re': edipo,
  troiane,
  spazio,
  'the-oracle': oracle,
  'meta-ar-filters': filters,
  'per-il-tuo-bene': bene,
  'dialogues-in-stone': stone,
};
