import type { ModularStudy } from './types';

const study: ModularStudy = {
  running: 'ENRICO IV',
  meta: [['MANIFESTO TEATRALE', 'THEATRE POSTER'], ['KORU TEATRO, PISA', 'KORU TEATRO, PISA'], ['MARZO 2026', 'MARCH 2026']],
  lead: ['Un matto che si crede re, o un re che fa il matto? Pirandello lascia il dubbio, il manifesto pure.', 'A madman who thinks he is king, or a king playing mad? Pirandello leaves the doubt open, and so does the poster.'],
  pages: [
    {
      k: ['LO SPETTACOLO', 'THE PLAY'],
      t: ['Caduto da cavallo, risvegliato imperatore', 'Fell off a horse, woke up emperor'],
      p: [
        ['Durante una cavalcata in costume un uomo cade, batte la testa e si convince di essere Enrico IV di Germania. Anni dopo è guarito, però continua la recita. È il testo di Luigi Pirandello che Koru Teatro ha portato al Teatro Sant’Andrea di Pisa il 20, 21 e 22 marzo 2026, con la regia di Giuseppe Mendicino.', 'During a costumed cavalcade a man falls, hits his head and becomes convinced he is Henry IV of Germany. Years later he has recovered, yet he keeps up the act. It is the play by Luigi Pirandello that Koru Teatro staged at Teatro Sant’Andrea in Pisa on 20, 21 and 22 March 2026, directed by Giuseppe Mendicino.'],
        ['Io ho curato il progetto grafico, dal manifesto alle storie per Instagram.', 'I took care of the graphic design, from the poster to the Instagram stories.'],
      ],
      side: { src: 'poster.jpg', alt: 'Final Enrico IV poster, black on yellow', cap: ['IL MANIFESTO FINALE', 'THE FINAL POSTER'] },
      narrow: true,
    },
    {
      k: ['TRE RIQUADRI', 'THREE PANELS'],
      t: ['Il Matto, il cavallo, gli scacchi', 'The Fool, the horse, the chessboard'],
      p: [['Il manifesto è diviso come una tavola a fumetti. Ogni riquadro è un pezzo della storia, ridotto a due colori e basta.', 'The poster is divided like a comic page. Each panel is a piece of the story, brought down to two colours.']],
      blocks: [{ cols: 3, ratio: '1 / 1', figs: [
        { src: 'detail-fool.jpg', alt: 'Detail of the Fool from the Rider-Waite tarot', cap: ['IL MATTO', 'THE FOOL'] },
        { src: 'detail-knight.jpg', alt: 'Detail of a rider on horseback in high contrast', cap: ['LA CAVALCATA', 'THE CAVALCADE'] },
        { src: 'detail-chess.jpg', alt: 'Detail of a chessboard with king and pieces', cap: ['LA SCACCHIERA', 'THE CHESSBOARD'] },
      ] }],
    },
    {
      k: ['IL MATTO', 'THE FOOL'],
      t: ['Un passo dal precipizio', 'One step from the edge'],
      p: [
        ['Il protagonista è l’arcano zero dei tarocchi Rider-Waite, disegnato da Pamela Colman Smith nel 1909. Cammina a testa alta verso il bordo di un burrone, e non si capisce se non lo vede o se ha deciso così.', 'The lead is card zero of the Rider-Waite tarot, drawn by Pamela Colman Smith in 1909. He walks with his head high towards the edge of a cliff, and you cannot tell if he has not seen it or if he has made up his mind.'],
        ['Mi sembrava il ritratto giusto per un personaggio che passa tutto il testo su quel bordo.', 'It felt like the right portrait for a character who spends the whole play on that edge.'],
      ],
      side: { src: 'detail-fool.jpg', alt: 'The Fool, enlarged' },
      flip: true,
    },
    {
      k: ['IL COLORE', 'THE COLOUR'],
      t: ['Venti versioni per un giallo', 'Twenty versions for one yellow'],
      note: ['La composizione ha funzionato presto. Il colore no. È partito rosso, è diventato verde, poi oro, poi di nuovo rosso. Alla ventesima versione è arrivato il giallo acido, ed è rimasto.', 'The composition worked early on. The colour did not. It started out red, turned green, then gold, then red again. Version twenty brought an acid yellow, and that one stayed.'],
      blocks: [
        { cols: 4, figs: [
          { src: 'v5-red.jpg', alt: 'Red version', cap: ['V5', 'V5'] },
          { src: 'v10-green.jpg', alt: 'Green version', cap: ['V10', 'V10'] },
          { src: 'v12-gold.jpg', alt: 'Gold version', cap: ['V12', 'V12'] },
          { src: 'v14-red.jpg', alt: 'Second red version', cap: ['V14', 'V14'] },
        ] },
        { p: ['Nel frattempo è cambiata anche la gerarchia: il logo della compagnia è salito in cima, le date sono diventate tre e i nomi hanno trovato un ordine.', 'The hierarchy changed along the way too: the company logo moved to the top, the dates became three and the names found their order.'] },
      ],
    },
    {
      k: ['IN VERTICALE', 'GOING VERTICAL'],
      t: ['Dal muro al telefono', 'From wall to phone'],
      p: [
        ['Per le storie ho tenuto gli stessi riquadri e lasciato respirare il nero sopra e sotto. Il giallo si riconosce anche passando velocemente col dito.', 'For the stories I kept the same panels and let the black breathe above and below. The yellow is recognisable even when you swipe fast.'],
      ],
      side: { src: 'story.jpg', alt: 'Instagram story version of the poster', cap: ['LA STORIA INSTAGRAM', 'THE INSTAGRAM STORY'] },
      narrow: true,
    },
  ],
  closing: {
    src: 'detail-chess.jpg', alt: 'Chessboard detail',
    t: ['Scacco matto', 'Checkmate'],
    p: [['Due colori, tre immagini e venti tentativi. Regia di Giuseppe Mendicino, assistenza alla regia di Martina Perodi e Luca Simonetti, costumi di Massimo Poli.', 'Two colours, three images and twenty attempts. Directed by Giuseppe Mendicino, assistant directors Martina Perodi and Luca Simonetti, costumes by Massimo Poli.']],
    meta: ['ENRICO IV · KORU TEATRO · 2026', 'ENRICO IV · KORU TEATRO · 2026'],
  },
};
export default study;
