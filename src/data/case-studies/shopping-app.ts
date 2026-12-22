import type { ModularStudy } from './types';

const study: ModularStudy = {
  running: 'SHOPPING APP',
  meta: [['APP MOBILE, PROTOTIPO', 'MOBILE APP, PROTOTYPE'], ['PROGETTO PERSONALE', 'PERSONAL PROJECT'], ['2024', '2024']],
  lead: ['Un’app di moda che si sfoglia come una rivista e si usa con un pollice.', 'A fashion app you leaf through like a magazine and use with one thumb.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Prima guardi, poi compri', 'Look first, buy later'],
      p: [
        ['Molte app di shopping si aprono su una griglia di prodotti tutti uguali. Ho provato a trattare la homepage come una pagina di giornale: titoli grandi, immagini a tutta larghezza e poche cose alla volta.', 'Many shopping apps open on a grid of identical products. I tried treating the homepage like a magazine page: big headlines, full-width images and only a few things at a time.'],
        ['Chi ha già un’idea precisa trova subito la ricerca. Chi non ce l’ha può scorrere e farsi venire voglia di un maglione.', 'If you know what you want, search is right there. If you don’t, you can scroll and slowly start wanting a jumper.'],
      ],
      side: { src: 'screen-home.jpg', alt: 'App homepage with editorial banners', cap: ['LA HOMEPAGE', 'THE HOMEPAGE'] },
      narrow: true,
    },
    {
      k: ['IL PROTOTIPO', 'THE PROTOTYPE'],
      t: ['Venti secondi di shopping', 'Twenty seconds of shopping'],
      p: [['È un prototipo navigabile fatto in Figma. Nel video passo da un prodotto alla home, poi profilo, preferiti e carrello, che è ancora vuoto.', 'It is a clickable prototype made in Figma. In the video I go from a product to the home, then profile, favourites and the cart, which is still empty.']],
      blocks: [{ video: { src: 'prototype.mp4', poster: 'prototype-poster.jpg', w: 508, h: 1032, label: 'Shopping App prototype' } }],
    },
    {
      k: ['LE SCHERMATE', 'THE SCREENS'],
      t: ['Dalla vetrina al cassetto', 'From shop window to drawer'],
      note: ['Il fucsia segna sempre la stessa cosa: dove sei e cosa puoi toccare. Tutto il resto lo lasciano fare alle fotografie.', 'Magenta always marks the same thing: where you are and what you can tap. The photographs do the rest.'],
      blocks: [{ cols: 4, figs: [
        { src: 'screen-category.jpg', alt: 'Category screen', cap: ['CATEGORIA', 'CATEGORY'] },
        { src: 'screen-product.jpg', alt: 'Product screen', cap: ['PRODOTTO', 'PRODUCT'] },
        { src: 'screen-favourites.jpg', alt: 'Favourites screen', cap: ['PREFERITI', 'FAVOURITES'] },
        { src: 'screen-profile.jpg', alt: 'Profile screen', cap: ['PROFILO', 'PROFILE'] },
      ] }],
    },
    {
      k: ['LA NAVIGAZIONE', 'NAVIGATION'],
      t: ['Tutto a portata di pollice', 'Everything within thumb’s reach'],
      note: ['Le aree principali stanno in basso, dove la mano arriva da sola. L’icona attiva sale dalla barra e si colora.', 'The main areas sit at the bottom, where your hand already is. The active icon rises from the bar and takes on colour.'],
      blocks: [{ cols: 3, cards: [
        { t: ['Ricerca sempre lì', 'Search, always there'], p: ['In cima alla home, a fianco del carrello, per chi sa già cosa vuole.', 'At the top of the home, next to the cart, for people who already know what they want.'] },
        { t: ['Banner da leggere', 'Banners worth reading'], p: ['Saldi, look scelti per te, felpe: ogni blocco è un titolo con la sua immagine.', 'Sales, looks picked for you, hoodies: each block is a headline with its own picture.'] },
        { t: ['Schede essenziali', 'Lean product pages'], p: ['Foto, prezzo, un bottone. La composizione del tessuto si apre se ti interessa.', 'Photo, price, one button. Fabric details open up if you care about them.'] },
      ] }],
    },
    {
      k: ['IL CARRELLO', 'THE CART'],
      t: ['Il tuo carrello è vuoto :|', 'Your cart is empty :|'],
      p: [
        ['Anche una schermata senza niente dentro è una schermata da disegnare. Qui una faccina perplessa ti dice come stanno le cose e ti offre due vie d’uscita: i preferiti o altro shopping.', 'A screen with nothing in it still needs designing. Here a puzzled little face tells you how things stand and gives you two ways out: your favourites or more shopping.'],
      ],
      side: { src: 'screen-cart.jpg', alt: 'Empty cart screen with a neutral face', cap: ['LO STATO VUOTO', 'THE EMPTY STATE'] },
      narrow: true, flip: true,
    },
    {
      k: ['IL FLUSSO', 'THE FLOW'],
      t: ['Visto dall’alto', 'Seen from above'],
      p: [['Le schermate tutte insieme in Figma, comprese quelle lunghe che sul telefono si vedono un pezzo alla volta.', 'All the screens together in Figma, including the long ones that you only see a piece at a time on the phone.']],
      blocks: [{ cols: 1, figs: [{ src: 'flow.jpg', alt: 'Overview of all app screens in Figma' }] }],
    },
  ],
  closing: {
    src: 'screen-category.jpg', alt: 'Category screen',
    t: ['Aggiungi ai preferiti', 'Add to favourites'],
    p: [['Un progetto personale per capire fin dove si può spingere il lato editoriale prima che un’app smetta di essere comoda. Le fotografie di moda sono immagini di repertorio.', 'A personal project to see how far you can push the editorial side before an app stops being comfortable. The fashion photographs are stock images.']],
    meta: ['SHOPPING APP · PROTOTIPO FIGMA · 2024', 'SHOPPING APP · FIGMA PROTOTYPE · 2024'],
  },
};
export default study;
