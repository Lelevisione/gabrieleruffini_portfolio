import type { ModularStudy } from './types';

// Fatti dalla lettera di presentazione del logo (PDF, settembre 2025).
const study: ModularStudy = {
  running: 'CLI · CENTRO LINGUISTICO',
  meta: [['PROPOSTA DI LOGO', 'LOGO PROPOSAL'], ['UNIVERSITÀ DI PISA', 'UNIVERSITY OF PISA'], ['2025', '2025']],
  lead: ['Due fumetti si incrociano e nel mezzo nasce una parola in comune.', 'Two speech bubbles cross, and a shared word appears in the middle.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Parliamone', 'Let’s talk about it'],
      p: [
        ['Il Centro Linguistico è il posto dove, all’Università di Pisa, si va a imparare a farsi capire. Il logo che ho proposto parte da lì: il dialogo come luogo in cui ci si incontra.', 'The Language Center is where people at the University of Pisa go to learn how to make themselves understood. The logo I proposed starts there: dialogue as a place where people meet.'],
        ['Ho preso il balloon, il simbolo più immediato che abbiamo per dire “qui qualcuno parla”, e ne ho messi due. Dove si sovrappongono il blu diventa più scuro e compare una forma nuova, che appartiene a entrambi.', 'I took the speech bubble, the quickest symbol we have for “someone is speaking here”, and used two of them. Where they overlap the blue gets darker and a new shape appears, one that belongs to both.'],
      ],
      side: { src: 'moodboard.jpg', alt: 'Moodboard with speech bubbles, quotation marks and people talking', cap: ['LA MOODBOARD', 'THE MOODBOARD'] },
    },
    {
      k: ['IL MARCHIO', 'THE MARK'],
      t: ['Un segno, tre letture', 'One mark, three readings'],
      note: ['Volevo una forma semplice, che si capisse subito e continuasse a dire qualcosa anche alla seconda occhiata.', 'I wanted a simple shape, clear at once, that still had something to say at a second look.'],
      blocks: [
        { figs: [{ src: 'logo-main.jpg', alt: 'CLI Centro Linguistico logo, vertical version' }], cols: 1 },
        { cols: 3, cards: [
          { t: ['Il dialogo', 'Dialogue'], p: ['Due balloon che si intersecano e creano uno spazio in comune, dove lingue e culture si ascoltano a vicenda.', 'Two bubbles that intersect and make a shared space, where languages and cultures listen to each other.'] },
          { t: ['Le virgolette', 'Quotation marks'], p: ['Lo stesso segno apre e custodisce la parola. Tiene insieme la lingua scritta e quella parlata.', 'The same sign opens and holds the spoken word. It ties written and spoken language together.'] },
          { t: ['La lingua', 'The tongue'], p: ['Guardando bene l’intersezione c’è una linguaccia stilizzata. È il dettaglio che toglie un po’ di serietà.', 'Look closely at the overlap and there is a stylised tongue sticking out. It is the detail that keeps things light.'] },
        ] },
      ],
    },
    {
      k: ['CARATTERE E COLORE', 'TYPE AND COLOUR'],
      t: ['Parente stretto dell’ateneo', 'A close relative of the university'],
      p: [['Il testo è composto in Swift Regular SC, il font ufficiale del logo dell’Università di Pisa. Così il Centro ha una sua faccia e si vede comunque di che famiglia è. La palette è corta: due blu, bianco e nero.', 'The text is set in Swift Regular SC, the official font of the University of Pisa logo. The Center gets its own face and you can still tell which family it comes from. The palette is short: two blues, white and black.']],
      blocks: [{ palette: [
        { hex: '#04497F', ink: '#ffffff', name: ['Blu CLI', 'CLI blue'] },
        { hex: '#0A3C66', ink: '#ffffff', name: ['Blu incontro', 'Overlap blue'] },
        { hex: '#FFFFFF', ink: '#111111', name: ['Bianco', 'White'] },
        { hex: '#000000', ink: '#ffffff', name: ['Nero', 'Black'] },
      ] }],
    },
    {
      k: ['LE VERSIONI', 'THE VERSIONS'],
      t: ['Uno per ogni spazio', 'One for every space'],
      note: ['La lettera che accompagna il logo dice anche quando usare quale versione, per evitare che venga schiacciato o rimpicciolito a caso.', 'The letter that comes with the logo also says when to use which version, so nobody squashes it or shrinks it at random.'],
      blocks: [
        { cols: 3, ratio: '3 / 2', figs: [
          { src: 'logo-negative.jpg', alt: 'White logo on blue', cap: ['VERTICALE, LA PREFERITA', 'VERTICAL, THE FAVOURITE'] },
          { src: 'logo-horizontal.jpg', alt: 'Horizontal logo', cap: ['ORIZZONTALE, SE MANCA ALTEZZA', 'HORIZONTAL, WHEN HEIGHT IS TIGHT'] },
          { src: 'logo-icon.jpg', alt: 'CLI icon', cap: ['ICONA, PER SOCIAL E FAVICON', 'ICON, FOR SOCIAL AND FAVICON'] },
        ] },
      ],
    },
    {
      k: ['IN USO', 'IN USE'],
      t: ['Dalla carta alla scheda del browser', 'From paper to browser tab'],
      p: [['L’ho provato su superfici che gli chiedono cose diverse: un foglio dove può prendersi spazio, una borsa di tela e i sedici pixel di una scheda.', 'I tested it on surfaces with different needs: a sheet of paper where it can take its time, a canvas bag and the sixteen pixels of a browser tab.']],
      blocks: [{ cols: 2, ratio: '3 / 2', figs: [
        { src: 'paper.jpg', alt: 'Logo printed on textured paper', cap: ['SU CARTA', 'ON PAPER'] },
        { src: 'tote-favicon.jpg', alt: 'Tote bag and favicon mockup', cap: ['BORSA E FAVICON', 'TOTE BAG AND FAVICON'] },
      ] }],
    },
  ],
  closing: {
    src: 'logo-negative.jpg', alt: 'White CLI logo on blue',
    t: ['Detto tra virgolette', 'In so many words'],
    p: [['È una proposta nata mentre studiavo Informatica Umanistica nello stesso ateneo. Mi piaceva l’idea che un centro linguistico avesse un logo che, appunto, parla.', 'It is a proposal I made while studying Digital Humanities at the same university. I liked the idea of a language center with a logo that actually speaks.']],
    meta: ['CLI · PROPOSTA DI IDENTITÀ VISIVA · 2025', 'CLI · VISUAL IDENTITY PROPOSAL · 2025'],
  },
};
export default study;
