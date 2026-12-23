import type { ModularStudy } from './types';

// Crediti e date dalla locandina; tappe dai file originali di gennaio 2026
// (locandine, disegni, foto del cast, carosello, animazione).
const study: ModularStudy = {
  running: 'PER IL TUO BENE',
  meta: [['CAMPAGNA TEATRALE', 'THEATRE CAMPAIGN'], ['KORU TEATRO, PISA', 'KORU TEATRO, PISA'], ['2026', '2026']],
  lead: ['Una valigia nera per la locandina, una famiglia di pastello rosso per Instagram. Lo spettacolo sta nel mezzo.', 'A black suitcase for the poster, a family in red crayon for Instagram. The play sits somewhere in between.'],
  pages: [
    {
      k: ['LO SPETTACOLO', 'THE PLAY'],
      t: ['Tornare a casa pesa', 'Going home is heavy'],
      p: [
        ['Per il tuo bene, di Pier Lorenzo Pisano, parla di un figlio che torna e di una famiglia che lo aspetta con tutto il suo affetto. Il problema è proprio quello. Koru Teatro l’ha portato in scena a Pisa, al Teatro Sant’Andrea, il 23 e 24 gennaio 2026, con la regia di Tiziano Rovai.', 'Per il tuo bene (“For your own good”), by Pier Lorenzo Pisano, is about a son who comes back and a family waiting for him with all its love. Which is exactly the problem. Koru Teatro staged it in Pisa, at Teatro Sant’Andrea, on 23 and 24 January 2026, directed by Tiziano Rovai.'],
        ['Io ho curato il progetto grafico: logo, locandina nei vari formati, carosello e animazione per presentare il cast.', 'I took care of the graphics: logo, poster in all its formats, plus the carousel and the animation that introduce the cast.'],
      ],
      side: { src: 'poster.jpg', alt: 'Poster of Per il tuo bene: a black suitcase in front of a red curtain', cap: ['LA LOCANDINA', 'THE POSTER'] },
      narrow: true,
    },
    {
      k: ['IL LOGO', 'THE LOGO'],
      t: ['Lettere strette come parenti', 'Letters as close as relatives'],
      note: ['Le tre righe si incastrano e si toccano, come succede a tavola. Un delfino salta fuori dalla O e chiude il titolo.', 'The three lines lock together and touch, as people do around a table. A dolphin leaps out of the O and closes the title.'],
      blocks: [{ cols: 2, figs: [
        { src: 'logo-black.jpg', alt: 'Black logo on a light background', cap: ['NERO SU CARTA', 'BLACK ON PAPER'] },
        { src: 'logo-white.jpg', alt: 'White logo on a dark background', cap: ['BIANCO SU SIPARIO', 'WHITE ON CURTAIN'] },
      ] }],
    },
    {
      k: ['LA LOCANDINA', 'THE POSTER'],
      t: ['Una valigia in scena da sola', 'A suitcase alone on stage'],
      note: ['Niente attori e niente casa: solo il bagaglio, con un piccolo delfino appeso al manico. Pisa è piena di studenti fuori sede, e quella valigia la conoscono bene.', 'No actors and no house: just the luggage, with a small dolphin hanging from the handle. Pisa is full of students living away from home, and they know that suitcase well.'],
      blocks: [
        { cols: 3, ratio: '4 / 5', fit: 'contain', figs: [
          { src: 'post.jpg', alt: 'Instagram grid version', cap: ['PER LA GRIGLIA', 'FOR THE GRID'] },
          { src: 'story.jpg', alt: 'Instagram story version', cap: ['PER LE STORIE', 'FOR STORIES'] },
          { src: 'web.jpg', alt: 'Square version for the ticket page', cap: ['PER LA BIGLIETTERIA', 'FOR THE TICKET PAGE'] },
        ] },
        { p: ['In fondo c’è la frase della campagna: «Tornare a casa è un bagaglio che pesa sempre». Solo due parole sono in rosso, «a casa».', 'At the bottom is the campaign line: “Going home is luggage that always weighs”. Only two words are in red, “a casa”, home.'] },
      ],
    },
    {
      k: ['IL CAMBIO DI TONO', 'THE CHANGE OF TONE'],
      t: ['Poi arriva il disegno del bambino', 'Then comes the child’s drawing'],
      note: ['Per il cast serviva l’opposto della locandina. Una famiglia come la disegnerebbe un bambino, dove tutti sorridono e si tengono per mano. Conoscendo il testo, fa più paura della valigia.', 'The cast needed the opposite of the poster. A family the way a child would draw it, where everyone smiles and holds hands. If you know the play, it is scarier than the suitcase.'],
      blocks: [
        { cols: 6, figs: [
          { src: 'd-figlio.jpg', alt: 'Crayon drawing of the son', cap: ['FIGLIO', 'SON'] },
          { src: 'd-mamma.jpg', alt: 'Crayon drawing of the mother', cap: ['MAMMA', 'MOTHER'] },
          { src: 'd-fratello.jpg', alt: 'Crayon drawing of the brother with headphones', cap: ['FRATELLO', 'BROTHER'] },
          { src: 'd-nonna.jpg', alt: 'Crayon drawing of the grandmother with curly hair', cap: ['NONNA', 'GRANDMOTHER'] },
          { src: 'd-zio.jpg', alt: 'Crayon drawing of the uncle with a bow tie', cap: ['ZIO', 'UNCLE'] },
          { src: 'd-ragazza.jpg', alt: 'Blue crayon drawing of the girlfriend', cap: ['RAGAZZA', 'GIRLFRIEND'] },
        ] },
        { p: ['La famiglia è tutta rossa. La ragazza è azzurra, perché in famiglia ci è entrata da fuori, e si vede subito.', 'The family is all red. The girlfriend is blue, because she comes from outside, and you can tell at once.'] },
      ],
    },
    {
      k: ['IL CAST', 'THE CAST'],
      t: ['Gli attori entrano nel foglio', 'The actors walk into the drawing'],
      p: [
        ['Le foto del cast sono state fatte contro un muro, con braccia larghe e gambe aperte. Una posa assurda da vedere da sola, che però è la stessa degli omini a pastello.', 'The cast photos were taken against a wall, arms out and legs apart. An absurd pose on its own, but the same one as the crayon figures.'],
        ['Scontornati e messi in fila, ognuno prende il posto del proprio disegno e dà la mano a parenti di due dimensioni.', 'Once cut out and lined up, each actor takes the place of their own drawing and holds hands with two-dimensional relatives.'],
      ],
      side: { src: 'raw.jpg', alt: 'Antonia Grimolizzi posing against a wall', cap: ['ANTONIA GRIMOLIZZI, PRIMA DEL PASTELLO', 'ANTONIA GRIMOLIZZI, BEFORE THE CRAYON'] },
      narrow: true,
    },
    {
      k: ['IL CAROSELLO', 'THE CAROUSEL'],
      t: ['E alla fine va sul frigo', 'And it ends up on the fridge'],
      note: ['Si parte dal sole con la famiglia intorno e si finisce in cucina, dove il disegno è tenuto su dalle calamite accanto alla locandina. In mezzo il prato scorre da una tavola all’altra, e a ogni passaggio un attore vero prende il posto di un omino.', 'It starts from the sun with the family around it and ends in the kitchen, where magnets hold the drawing up next to the poster. In between, the lawn runs from one slide to the next, and each time a real actor replaces a stick figure.'],
      blocks: [{ cols: 4, figs: [
        { src: 'sun.jpg', alt: 'The sun with the crayon family around it, Meet the cast', cap: ['MEET THE CAST', 'MEET THE CAST'] },
        { src: 'c-figlio.jpg', alt: 'Matteo Gonfiantini as the son', cap: ['MATTEO GONFIANTINI', 'MATTEO GONFIANTINI'] },
        { src: 'c-mamma.jpg', alt: 'Antonia Grimolizzi as the mother', cap: ['ANTONIA GRIMOLIZZI', 'ANTONIA GRIMOLIZZI'] },
        { src: 'c-fratello.jpg', alt: 'Vincenzo Hideki Kenichi Sacco as the brother', cap: ['VINCENZO H. K. SACCO', 'VINCENZO H. K. SACCO'] },
        { src: 'c-nonna.jpg', alt: 'Annamaria Congedo as the grandmother', cap: ['ANNAMARIA CONGEDO', 'ANNAMARIA CONGEDO'] },
        { src: 'c-zio.jpg', alt: 'Federico Librino as the uncle', cap: ['FEDERICO LIBRINO', 'FEDERICO LIBRINO'] },
        { src: 'c-fidanzata.jpg', alt: 'Chiara Santini as the girlfriend', cap: ['CHIARA SANTINI', 'CHIARA SANTINI'] },
        { src: 'c-end.jpg', alt: 'The drawing on the fridge, with the note “Ci vediamo a teatro”', cap: ['CI VEDIAMO A TEATRO', 'SEE YOU AT THE THEATRE'] },
      ] }],
    },
    {
      k: ["L'ANIMAZIONE", 'THE ANIMATION'],
      t: ['Settantasette secondi di girotondo', 'Seventy-seven seconds of ring-a-ring'],
      note: ['È il video in cima alla pagina. La parola «famiglia» salta da un giornale all’altro, poi parte la fila di omini. Quando si ferma, uno è diventato una persona.', 'It’s the video at the top of the page. The word “famiglia” jumps from one newspaper to another, then the row of figures starts moving. When it stops, one of them has become a person.'],
      blocks: [
        { cols: 4, ratio: '9 / 16', figs: [
          { src: 'a-word.jpg', alt: 'The word famiglia highlighted in a newspaper', cap: ['LA PAROLA', 'THE WORD'] },
          { src: 'a-line.jpg', alt: 'The row of crayon figures with an actor in the middle', cap: ['LA FILA', 'THE ROW'] },
          { src: 'a-name.jpg', alt: 'Name and role of the actor over the sun', cap: ['LA PRESENTAZIONE', 'THE INTRODUCTION'] },
          { src: 'a-shatter.jpg', alt: 'The image breaking into shards', cap: ['LA ROTTURA', 'THE BREAK'] },
        ] },
        { cols: 3, cards: [
          { t: ['Un oggetto a testa', 'One object each'], p: ['Valigie per il figlio, baci per la mamma, il tocco di laurea per il fratello, una bustina di tè per la nonna, messaggi per lo zio. Alla ragazza tocca il delfino.', 'Suitcases for the son, kisses for the mother, a graduation cap for the brother, a tea bag for the grandmother, text messages for the uncle. The girlfriend gets the dolphin.'] },
          { t: ['Tutto si rompe', 'Everything breaks'], p: ['Tra un parente e l’altro l’immagine va in schegge, come un vetro. È l’unico momento in cui il disegno perde la pazienza.', 'Between one relative and the next the image shatters like glass. It is the only moment when the drawing loses its temper.'] },
          { t: ['Sotto c’era la valigia', 'The suitcase was underneath'], p: ['Alla fine il foglio si strappa e dietro compare la locandina. I due toni della campagna si incontrano lì.', 'At the end the paper tears and the poster appears behind it. That is where the two tones of the campaign meet.'] },
        ] },
      ],
    },
    {
      k: ['IN GIRO', 'OUT THERE'],
      t: ['Dallo schermo al palco', 'From the screen to the stage'],
      note: ['La campagna è uscita sui canali di Koru Teatro nei giorni prima del debutto. Poi è toccato a una tovaglia a quadri.', 'The campaign ran on Koru Teatro’s channels in the days before opening night. Then it was a checked tablecloth’s turn.'],
      blocks: [{ cols: 3, ratio: '3 / 4', figs: [
        { src: 'ig-story.jpg', alt: 'The poster as an Instagram story with a ticket link', cap: ['LA STORIA, 13 GENNAIO', 'THE STORY, 13 JANUARY'] },
        { src: 'ig-post.jpg', alt: 'Koru Teatro post with the poster and handwritten notes', cap: ['IL POST DI KORU TEATRO', 'KORU TEATRO’S POST'] },
        { src: 'stage.jpg', alt: 'Three actors at a table with a checked tablecloth on stage', cap: ['IN SCENA', 'ON STAGE'] },
      ] }],
    },
  ],
  closing: {
    src: 'florence.jpg',
    alt: 'Poster of the Florence version, without dates',
    t: ['La valigia è ripartita', 'The suitcase left again'],
    p: [
      ['A settembre 2026 ho rimesso mano alla locandina per Firenze. Stesso delfino, stesso sipario, più spazio al titolo.', 'In September 2026 I went back to the poster for Florence. Same dolphin, same curtain, more room for the title.'],
      ['Il sole con la famiglia intorno è diventato anche un marchio a sé. La valigia, per ora, resta il bagaglio che mi porto dietro più volentieri.', 'The sun with the family around it became a mark of its own too. The suitcase, for now, is the luggage I’m happiest to carry.'],
    ],
    meta: ['REGIA: TIZIANO ROVAI · ASSISTENTE: NATALIA MENCONI · PROGETTO GRAFICO: GABRIELE RUFFINI', 'DIRECTED BY TIZIANO ROVAI · ASSISTANT: NATALIA MENCONI · GRAPHICS: GABRIELE RUFFINI'],
  },
};
export default study;
