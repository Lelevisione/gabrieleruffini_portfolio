import type { ModularStudy } from './types';

// Fatti dall'ebook stesso (colophon: luglio 2025).
const study: ModularStudy = {
  running: 'CRONACHE DEL SEGNO',
  meta: [['EBOOK EPUB 3', 'EPUB 3 EBOOK'], ['EDITORIA DIGITALE, UNIPI', 'DIGITAL PUBLISHING, UNIPI'], ['LUGLIO 2025', 'JULY 2025']],
  lead: ['Una piccola storia del graphic design che cambia vestito a ogni capitolo.', 'A short history of graphic design that changes clothes with every chapter.'],
  pages: [
    {
      k: ['IL LIBRO', 'THE BOOK'],
      t: ['Un ebook camaleonte', 'A chameleon ebook'],
      p: [
        ['Raccontare la storia della grafica con una gabbia sola mi sembrava un’occasione persa. Così ogni capitolo prende caratteri, colori e impaginazione dal periodo di cui parla.', 'Telling the history of graphics with a single grid felt like a missed chance. So each chapter borrows typefaces, colours and layout from the period it talks about.'],
        ['È il progetto del corso di Editoria Digitale all’Università di Pisa. I contenuti partono dalla mia tesi triennale, riscritta per stare in un formato da sfogliare.', 'It is my project for the Digital Publishing course at the University of Pisa. The content comes from my bachelor’s thesis, rewritten for a format made to be leafed through.'],
      ],
      side: { src: 'cover-page.jpg', alt: 'Ebook cover, a mosaic of historic posters and patterns', cap: ['LA COPERTINA', 'THE COVER'] },
      narrow: true,
      blocks: [{ stats: [
        { v: '5', l: ['epoche, cinque impaginazioni', 'eras, five layouts'] },
        { v: '39', l: ['pagine a layout fisso', 'fixed-layout pages'] },
        { v: '5', l: ['progettisti raccontati da vicino', 'designers up close'] },
        { v: '1', l: ['linea del tempo da toccare', 'timeline to tap'] },
      ] }],
    },
    {
      k: ['ARTS & CRAFTS', 'ARTS & CRAFTS'],
      t: ['Si parte dalle foglie', 'It starts with leaves'],
      note: ['Pattern naturali a tutta larghezza e titoli corsivi pieni di contrasto. William Morris spunta dal testo, che gli gira attorno.', 'Full-width natural patterns and high-contrast italic titles. William Morris steps out of the text, which wraps around him.'],
      blocks: [{ cols: 3, figs: [
        { src: 'roots.jpg', alt: 'Chapter opening on roots and signs', cap: ['RADICI E SEGNI', 'ROOTS AND SIGNS'] },
        { src: 'arts-crafts.jpg', alt: 'Arts and Crafts chapter opening', cap: ['ARTS & CRAFTS', 'ARTS & CRAFTS'] },
        { src: 'morris.jpg', alt: 'William Morris page', cap: ['WILLIAM MORRIS', 'WILLIAM MORRIS'] },
      ] }],
    },
    {
      k: ['BAUHAUS', 'BAUHAUS'],
      t: ['cerchio, quadrato, minuscolo', 'circle, square, lowercase'],
      p: [['I titoli passano al minuscolo e il fregio in alto si costruisce con quarti di cerchio. Herbert Bayer ha la sua pagina, con le parole che gli fanno spazio.', 'Titles switch to lowercase and the band at the top is built from quarter circles. Herbert Bayer gets his own page, with the words making room for him.']],
      blocks: [{ cols: 2, figs: [
        { src: 'bauhaus.jpg', alt: 'Bauhaus chapter opening', cap: ['L’APERTURA', 'THE OPENING'] },
        { src: 'bayer.jpg', alt: 'Herbert Bayer page', cap: ['HERBERT BAYER', 'HERBERT BAYER'] },
      ] }],
    },
    {
      k: ['SWISS STYLE', 'SWISS STYLE'],
      t: ['Silenzio, griglia', 'Quiet, grid'],
      note: ['Qui il bianco occupa metà pagina e la H di Helvetica l’altra metà. Con Müller-Brockmann il capitolo si asciuga fino all’essenziale.', 'Here white space takes half the page and the H of Helvetica takes the other half. With Müller-Brockmann the chapter dries down to the essentials.'],
      blocks: [{ cols: 3, figs: [
        { src: 'swiss.jpg', alt: 'Swiss Style chapter opening', cap: ['L’APERTURA', 'THE OPENING'] },
        { src: 'helvetica.jpg', alt: 'Helvetica page with a giant letter H', cap: ['HELVETICA', 'HELVETICA'] },
        { src: 'brockmann.jpg', alt: 'Josef Müller-Brockmann page', cap: ['MÜLLER-BROCKMANN', 'MÜLLER-BROCKMANN'] },
      ] }],
    },
    {
      k: ['DAL CAOS AL DIGITALE', 'FROM CHAOS TO DIGITAL'],
      t: ['Poi qualcuno rompe la griglia', 'Then someone breaks the grid'],
      note: ['Paula Scher scrive a voce alta, quindi anche la pagina alza il volume. Con la Digital Age arrivano icone, pixel e fiori cromati, fino a Beeple.', 'Paula Scher writes out loud, so the page turns up the volume too. The Digital Age brings icons, pixels and chrome flowers, all the way to Beeple.'],
      blocks: [{ cols: 4, figs: [
        { src: 'postmodern.jpg', alt: 'Postmodernism chapter opening', cap: ['POSTMODERNISMO', 'POSTMODERNISM'] },
        { src: 'scher.jpg', alt: 'Paula Scher page', cap: ['PAULA SCHER', 'PAULA SCHER'] },
        { src: 'digital.jpg', alt: 'Digital Age chapter opening', cap: ['DIGITAL AGE', 'DIGITAL AGE'] },
        { src: 'beeple.jpg', alt: 'Beeple page', cap: ['BEEPLE', 'BEEPLE'] },
      ] }],
    },
    {
      k: ['LA TIMELINE', 'THE TIMELINE'],
      t: ['Tocca un anno', 'Tap a year'],
      p: [
        ['La linea del tempo attraversa la pagina come una strada con le curve. Toccando una data si apre una scheda dedicata a quel momento, con lo stile di quel momento.', 'The timeline runs across the page like a winding road. Tap a date and a card opens for that moment, in the style of that moment.'],
        ['È la parte che sfrutta davvero il formato: su carta sarebbe stata una didascalia.', 'It is the part that really uses the format: on paper it would have been a caption.'],
      ],
      side: { src: 'timeline.jpg', alt: 'Timeline page with a winding dark road and dates', cap: ['LA STRADA DEL TEMPO', 'THE ROAD THROUGH TIME'] },
      narrow: true, flip: true,
      blocks: [{ cols: 6, figs: [
        { src: 'card-morris.jpg', alt: 'Arts and Crafts pop-up card' },
        { src: 'card-jugen.jpg', alt: 'Jugendstil pop-up card' },
        { src: 'card-bauhaus.jpg', alt: 'Bauhaus pop-up card' },
        { src: 'card-tipografia.jpg', alt: 'Die Neue Typografie pop-up card' },
        { src: 'card-swissstyle.jpg', alt: 'Swiss Style pop-up card' },
        { src: 'card-memphis.jpg', alt: 'Memphis pop-up card' },
      ] }],
    },
  ],
  closing: {
    src: 'conclusion.jpg', alt: 'Closing page of the ebook',
    t: ['Fine del file, inizio di uno sguardo', 'End of file, start of a gaze'],
    p: [['La frase sta nell’ultima pagina del libro. L’ebook si può sfogliare anche qui, nella libreria del portfolio.', 'That line is on the last page of the book. You can also leaf through the ebook here, in the portfolio library.']],
    meta: ['CRONACHE DEL SEGNO · EBOOK · 2025', 'CRONACHE DEL SEGNO · EBOOK · 2025'],
  },
};
export default study;
