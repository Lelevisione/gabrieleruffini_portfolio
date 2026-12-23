import type { ModularStudy } from './types';

// Fatti e numeri dal portfolio PDF di novembre 2026 e dallo screenshot delle
// statistiche di Meta Spark. Anno 2024: la piattaforma ha chiuso a gennaio 2025.
const study: ModularStudy = {
  running: 'META AR FILTERS',
  meta: [['FILTRI IN REALTÀ AUMENTATA', 'AUGMENTED REALITY FILTERS'], ['INSTAGRAM E FACEBOOK', 'INSTAGRAM AND FACEBOOK'], ['2024', '2024']],
  lead: ['Quattro filtri per la faccia, fatti per imparare Meta Spark. Poi la gente ha cominciato ad aprirli.', 'Four face filters, made to learn Meta Spark. Then people started opening them.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Imparare mettendoci la faccia', 'Learning face first'],
      p: [
        ['Volevo capire come si costruisce un effetto in realtà aumentata e ho iniziato dal banco di prova più comodo che avevo: la mia faccia. Ho imparato Meta Spark da solo, un filtro alla volta.', 'I wanted to understand how an augmented reality effect is built, and I started from the handiest test bench I had: my own face. I taught myself Meta Spark, one filter at a time.'],
        ['Ne sono usciti due quiz e due travestimenti, pubblicati su Instagram e Facebook. Ideazione, grafica e montaggio dell’effetto sono miei, e anche il modello che vedi nelle foto.', 'The result was two quizzes and two disguises, published on Instagram and Facebook. Concept, graphics and build are mine, and so is the model in the pictures.'],
      ],
      side: { src: 'wings.jpg', alt: 'Gabriele trying on the feathered wings filter', cap: ['IL MODELLO, POCO CONVINTO', 'THE MODEL, NOT QUITE CONVINCED'] },
      narrow: true,
    },
    {
      k: ['I FILTRI', 'THE FILTERS'],
      t: ['Un cane, un gatto, due ali e una corona', 'A dog, a cat, two wings and a crown'],
      note: ['I nomi sono quelli veri, scritti come li trovavi su Instagram.', 'The names are the real ones, spelled the way you found them on Instagram.'],
      blocks: [
        { cols: 4, ratio: '5 / 8', figs: [
          { src: 'dog.jpg', alt: 'Dog Test filter with a card above the forehead', cap: ['DOG TEST?', 'DOG TEST?'] },
          { src: 'cat.jpg', alt: 'Cat Paintings Quiz filter with a tilted sign', cap: ['CAT PAINTINGS QUIZ', 'CAT PAINTINGS QUIZ'] },
          { src: 'wings.jpg', alt: 'Blue feathered wings behind the shoulders', cap: ['ALETTE PIUMOSE', 'ALETTE PIUMOSE (FEATHERY WINGS)'] },
          { src: 'crown.jpg', alt: 'A crown of pink hearts and stars on the hair', cap: ['EMOJI CROWN', 'EMOJI CROWN'] },
        ] },
        { cols: 4, cards: [
          { t: ['Che cane sei oggi?', 'Which dog are you today?'], p: ['Un cartellino sopra la fronte e un cane che ti assomiglia più di quanto vorresti.', 'A card above your forehead and a dog that looks more like you than you’d want.'] },
          { t: ['Che gatto dipinto sei?', 'Which weird cat painting are you?'], p: ['Lo stesso gioco con i gatti strani dei quadri. Qui si vede la laurea in Storia dell’arte.', 'The same game with the weird cats of old paintings. This is where the art history degree shows.'] },
          { t: ['Ali blu', 'Blue wings'], p: ['Due ali piumate che spuntano dietro le spalle e seguono la testa.', 'Two feathered wings that sprout behind your shoulders and follow your head.'] },
          { t: ['Corona di emoji', 'Emoji crown'], p: ['Cuori e stelline che restano in equilibrio sui capelli.', 'Hearts and little stars balancing on your hair.'] },
        ] },
      ],
    },
    {
      k: ['COME SONO FATTI', 'HOW THEY WORK'],
      t: ['Due famiglie, un trucco solo', 'Two families, one trick'],
      note: ['Tutti e quattro partono dal tracciamento del volto: l’effetto sa dov’è la tua faccia e ci resta attaccato.', 'All four start from face tracking: the effect knows where your face is and stays stuck to it.'],
      blocks: [{ cols: 2, cream: true, cards: [
        { t: ['I quiz', 'The quizzes'], p: ['Una domanda in testa e un risultato da mostrare agli amici. Quello che si passa agli amici è la risposta, e il filtro viaggia con lei.', 'A question on your head and a result to show your friends. People pass on the answer they got, and the filter travels with it.'] },
        { t: ['I travestimenti', 'The disguises'], p: ['Ali e corona aggiungono le particelle al tracciamento. Sono da indossare: li apri, ti guardi e ti fai la foto.', 'Wings and crown add particles to the tracking. They are there to be worn: open, look at yourself, take the picture.'] },
      ] }],
    },
    {
      k: ['I NUMERI', 'THE NUMBERS'],
      t: ['143.250 aperture, zero pubblicità', '143,250 opens, zero ads'],
      p: [
        ['Non ho speso un euro per promuoverli. I filtri hanno girato da soli, passando da una storia all’altra.', 'I didn’t spend a euro promoting them. The filters travelled on their own, from one story to the next.'],
        ['Il dato che preferisco è il secondo: ogni quattro aperture c’è stata circa una foto o un video.', 'The figure I like best is the second one: for every four opens, there was roughly one photo or video taken.'],
      ],
      side: { src: 'stats.jpg', alt: 'Meta Spark insights: opens, captures, saves, shares, uses and impressions', cap: ['LA PANORAMICA DI META SPARK', 'THE META SPARK OVERVIEW'] },
      blocks: [
        { stats: [
          { v: '143k', l: ['aperture', 'opens'] },
          { v: '34k', l: ['foto e video acquisiti', 'photos and videos captured'] },
          { v: '4876', l: ['condivisioni', 'shares'] },
          { v: '3689', l: ['salvataggi', 'saves'] },
        ] },
      ],
    },
  ],
  closing: {
    src: '01-grid.jpg',
    alt: 'The filters on the Instagram profile grid',
    t: ['Il filtro è spento, la faccia resta', 'The filter is off, the face remains'],
    p: [
      ['A gennaio 2025 Meta ha chiuso Spark agli effetti di terze parti, quindi questi filtri oggi non si possono più provare. Restano le foto, i numeri e una certa familiarità con i gatti brutti della pittura europea.', 'In January 2025 Meta closed Spark to third-party effects, so these filters can no longer be tried. What’s left is the pictures, the numbers and a certain familiarity with badly painted cats.'],
      ['Con la realtà estesa ho continuato, e dalle facce sono passato a stanze intere in Unity.', 'Extended reality has kept me busy since, and the faces have turned into whole rooms in Unity.'],
    ],
    meta: ['IDEAZIONE, GRAFICA E SVILUPPO: GABRIELE RUFFINI', 'CONCEPT, GRAPHICS AND BUILD: GABRIELE RUFFINI'],
  },
};
export default study;
