import type { ModularStudy } from './types';

const study: ModularStudy = {
  running: 'TROIANE',
  meta: [['MANIFESTO TEATRALE', 'THEATRE POSTER'], ['KORU TEATRO, PISA', 'KORU TEATRO, PISA'], ['APRILE 2026', 'APRIL 2026']],
  lead: ['La guerra è finita da un giorno. Qui comincia la storia di chi resta.', 'The war ended a day ago. This is where the story of those left behind begins.'],
  pages: [
    {
      k: ['LO SPETTACOLO', 'THE PLAY'],
      t: ['Il giorno dopo', 'The day after'],
      p: [
        ['Euripide racconta la caduta di Troia dal punto di vista delle donne sconfitte, mentre aspettano di sapere a chi verranno assegnate. Koru Teatro ha messo in scena il testo al Teatro Sant’Andrea di Pisa dal 17 al 19 aprile 2026, con la regia di Giuseppe Mendicino.', 'Euripides tells the fall of Troy from the side of the defeated women, as they wait to hear whom they will be given to. Koru Teatro staged the play at Teatro Sant’Andrea in Pisa from 17 to 19 April 2026, directed by Giuseppe Mendicino.'],
        ['Per il manifesto ho scelto il collage: carta strappata, pezzi che non combaciano, una figura intera solo a metà.', 'For the poster I chose collage: torn paper, pieces that do not match, a figure that is only half whole.'],
      ],
      side: { src: 'poster.jpg', alt: 'Final Troiane poster, collage with a classical bust', cap: ['IL MANIFESTO FINALE', 'THE FINAL POSTER'] },
      narrow: true,
    },
    {
      k: ['IL VOLTO', 'THE FACE'],
      t: ['Una statua che perde i pezzi', 'A statue losing its pieces'],
      p: [
        ['Il busto è classico e composto fino alle labbra. Sopra, una maschera scura gli copre gli occhi e poi esplode in schegge. In mezzo ai frammenti volano degli uccelli.', 'The bust is classical and composed up to the lips. Above, a dark mask covers the eyes and then bursts into shards. Birds fly among the fragments.'],
        ['Le macchie rosse dietro la testa sono l’unico colore pieno, e bastano.', 'The red shapes behind the head are the only solid colour, and they are enough.'],
      ],
      side: { src: 'detail-mask.jpg', alt: 'Detail of the shattering mask on the bust', cap: ['LA MASCHERA', 'THE MASK'] },
      flip: true,
    },
    {
      k: ['LA CITTÀ', 'THE CITY'],
      t: ['Troia brucia in basso', 'Troy burns at the bottom'],
      note: ['Le mura stanno sul petto della statua, piccole come un ricordo. Hanno ancora le fiamme accese.', 'The walls stand on the statue’s chest, small as a memory. The flames are still going.'],
      blocks: [{ cols: 1, figs: [{ src: 'detail-wall.jpg', alt: 'Detail of the burning city walls' }] }],
    },
    {
      k: ['LA CARTA', 'THE PAPER'],
      t: ['Notizie dal fronte', 'News from the front'],
      p: [['Lo sfondo è fatto di pagine di giornale scolorite, con le righe che si leggono appena. Una tragedia di duemilaquattrocento anni fa stampata sopra le notizie di ieri.', 'The background is made of faded newspaper pages, with lines you can barely read. A tragedy from two thousand four hundred years ago printed over yesterday’s news.']],
      blocks: [{ cols: 1, figs: [{ src: 'detail-type.jpg', alt: 'Title Troiane over faded newspaper' }] }],
    },
    {
      k: ['LE VERSIONI', 'THE VERSIONS'],
      t: ['Spostare tutto di un centimetro', 'Moving everything by a centimetre'],
      note: ['L’immagine era quasi a posto dalla quarta versione. Da lì in poi il lavoro è stato sulle parole: date più grandi, orari che si leggono da lontano, nomi in colonna.', 'The image was almost there by version four. From then on the work was on the words: bigger dates, times you can read from a distance, names in a column.'],
      blocks: [{ cols: 4, ratio: '5 / 7', fit: 'contain', figs: [
        { src: 'v4.jpg', alt: 'Version four', cap: ['V4, 28 MARZO', 'V4, 28 MARCH'] },
        { src: 'v5.jpg', alt: 'Version five', cap: ['V5, 31 MARZO', 'V5, 31 MARCH'] },
        { src: 'poster.jpg', alt: 'Final version', cap: ['FINALE', 'FINAL'] },
        { src: 'story.jpg', alt: 'Instagram story', cap: ['STORIA INSTAGRAM', 'INSTAGRAM STORY'] },
      ] }],
    },
  ],
  closing: {
    src: 'detail-mask.jpg', alt: 'Detail of the mask',
    t: ['Quello che resta', 'What is left'],
    p: [['Regia di Giuseppe Mendicino, assistenza alla regia di Chiara Santini e Luca Simonetti.', 'Directed by Giuseppe Mendicino, assistant directors Chiara Santini and Luca Simonetti.']],
    meta: ['TROIANE · KORU TEATRO · 2026', 'TROIANE · KORU TEATRO · 2026'],
  },
};
export default study;
