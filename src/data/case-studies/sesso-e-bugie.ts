import type { ModularStudy } from './types';

// Cornice botanica e fotografie del manifesto blu: base generata con AI,
// dichiarata nel testo.
const study: ModularStudy = {
  running: 'SESSO E BUGIE',
  meta: [['MANIFESTO TEATRALE', 'THEATRE POSTER'], ['KORU TEATRO, PISA', 'KORU TEATRO, PISA'], ['OTTOBRE 2026', 'OCTOBER 2026']],
  lead: ['Tre coppie, un barbecue e un diario che era meglio non aprire.', 'Three couples, a barbecue and a diary best left closed.'],
  pages: [
    {
      k: ['LO SPETTACOLO', 'THE PLAY'],
      t: ['Un tranquillo pomeriggio nel Connecticut', 'A quiet afternoon in Connecticut'],
      p: [
        ['La commedia di Woody Allen comincia in una villa elegante, con il sole e gli amici a pranzo. Basta un dettaglio fuori posto e le buone maniere vanno a rotoli. Koru Teatro l’ha portata in scena al Teatro Sant’Andrea di Pisa dal 23 al 25 ottobre 2026, con la regia di Chiara Santini.', 'Woody Allen’s comedy opens in an elegant villa, with sunshine and friends over. One detail out of place and good manners fall apart. Koru Teatro staged it at Teatro Sant’Andrea in Pisa from 23 to 25 October 2026, directed by Chiara Santini.'],
        ['Il manifesto finale sembra il frontespizio di un libro antico e rispettabile. Lo sembra soltanto.', 'The final poster looks like the title page of an old, respectable book. Looks like.'],
      ],
      side: { src: 'poster.jpg', alt: 'Final poster, magenta botanical frame on black', cap: ['IL MANIFESTO FINALE', 'THE FINAL POSTER'] },
      narrow: true,
    },
    {
      k: ['LE OCHE', 'THE GEESE'],
      t: ['All’inizio erano oche', 'It began with geese'],
      note: ['La prima idea, a giugno, era un pettegolezzo rosa: gente che si parla all’orecchio e uno stormo di oche che ascolta dall’alto. Prima due figure su un fondo sfumato, poi quattro su un magenta pieno.', 'The first idea, in June, was a pink piece of gossip: people whispering in each other’s ears and a flock of geese listening from above. First two figures on a gradient, then four on solid magenta.'],
      blocks: [{ cols: 2, figs: [
        { src: 'geese-v3.jpg', alt: 'Early pink version with two people whispering', cap: ['GIUGNO, V3', 'JUNE, V3'] },
        { src: 'geese-v10.jpg', alt: 'Version ten with four people whispering', cap: ['GIUGNO, V10', 'JUNE, V10'] },
      ] }],
    },
    {
      k: ['LA PISCINA', 'THE POOL'],
      t: ['Poi un tuffo nel blu', 'Then a dive into blue'],
      p: [
        ['A ottobre ho provato la strada opposta: il titolo enorme e storto, una festa in piscina stampata in negativo e, in basso, il nascondiglio nel camino con il diario dentro.', 'In October I tried the opposite route: a huge crooked title, a pool party printed in negative and, at the bottom, the hiding place in the fireplace with the diary inside.'],
        ['È una proposta rimasta nel cassetto. Le fotografie di partenza sono generate con AI, poi trattate a un colore.', 'This proposal stayed in the drawer. The starting photographs were generated with AI, then turned into a single colour.'],
      ],
      side: { src: 'pool.jpg', alt: 'Alternative poster with a giant magenta title and a pool party in blue', cap: ['LA PROPOSTA BLU', 'THE BLUE PROPOSAL'] },
      narrow: true, flip: true,
    },
    {
      k: ['LA CORNICE', 'THE FRAME'],
      t: ['Guarda bene tra le foglie', 'Look closely at the leaves'],
      note: ['Tra i rami ci sono un cigno, un giradischi, uno specchio e un fucile. Da lontano è una decorazione, da vicino sono indizi.', 'Hidden in the branches are a swan, a record player, a mirror and a rifle. From afar it is decoration, up close it is evidence.'],
      blocks: [
        { cols: 1, figs: [{ src: 'detail-frame-top.jpg', alt: 'Top of the frame with a swan and a record player' }, { src: 'detail-frame-bottom.jpg', alt: 'Bottom corners of the botanical frame with hidden objects' }] },
        { p: ['La base della cornice è generata con AI, con un lavoro che va oltre il singolo prompt, e poi molto rimaneggiata a mano: oggetti, simmetrie, tratto, colore.', 'The base of the frame was generated with AI, through a process that goes beyond a single prompt, and then heavily reworked by hand: objects, symmetries, line, colour.'] },
      ],
    },
    {
      k: ['IL TITOLO', 'THE TITLE'],
      t: ['Peccati in gotico', 'Sins in blackletter'],
      p: [['Le lettere gotiche danno al titolo un tono solenne che il testo smentisce dopo due battute. Le proporzioni tra titolo, autore e traduttori seguono le indicazioni richieste per i testi di Woody Allen.', 'Blackletter gives the title a solemn tone that the play undoes within two lines. The proportions between title, author and translators follow the rules required for Woody Allen’s works.']],
      blocks: [{ cols: 1, figs: [{ src: 'detail-title.jpg', alt: 'Blackletter title Sesso e Bugie di Woody Allen' }] }],
    },
    {
      k: ['IN SALA', 'IN THE THEATRE'],
      t: ['L’oca è tornata', 'The goose is back'],
      note: ['Le oche uscite dal manifesto sono rientrate dalla porta di servizio: una ti aspetta sul retro del foglio di sala.', 'The geese that left the poster came back through the side door: one is waiting for you on the back of the programme.'],
      blocks: [{ cols: 3, ratio: '5 / 7', fit: 'contain', figs: [
        { src: 'sheet-front.jpg', alt: 'Programme sheet with synopsis and credits', cap: ['FOGLIO DI SALA', 'PROGRAMME'] },
        { src: 'sheet-back.jpg', alt: 'Illustrated goose on magenta', cap: ['IL RETRO', 'THE BACK'] },
        { src: 'story.jpg', alt: 'Instagram story version', cap: ['LA STORIA INSTAGRAM', 'THE INSTAGRAM STORY'] },
      ] }],
    },
  ],
  closing: {
    src: 'sheet-back.jpg', alt: 'Illustrated goose on magenta',
    t: ['Quack', 'Quack'],
    p: [['Regia di Chiara Santini, assistenza alla regia di Luca Simonetti, assistenza alla drammaturgia di Jonathan Marsella. Traduzione di Adriana Chiesa di Palma, Rita Cirio e Attilio Corsini, per gentile concessione dell’Agenzia Danesi Tolnay.', 'Directed by Chiara Santini, assistant director Luca Simonetti, assistant dramaturg Jonathan Marsella. Translation by Adriana Chiesa di Palma, Rita Cirio and Attilio Corsini, courtesy of Agenzia Danesi Tolnay.']],
    meta: ['SESSO E BUGIE · KORU TEATRO · 2026', 'SESSO E BUGIE · KORU TEATRO · 2026'],
  },
};
export default study;
