import type { ModularStudy } from './types';

// Fatti dalle bozze, dal copione e dalle note di lavoro (8-14 dicembre 2026).
// Diversi oggetti 3D sono generati con Meshy, dichiarato nel testo.
const study: ModularStudy = {
  running: 'SPAZIO',
  meta: [['MANIFESTO TEATRALE, 3D', 'THEATRE POSTER, 3D'], ['I POSTUMI TEATRO', 'I POSTUMI TEATRO'], ['DICEMBRE 2026', 'DECEMBER 2026']],
  lead: ['Un letto lunghissimo e due persone che dormono alle estremità opposte.', 'A very long bed and two people sleeping at opposite ends.'],
  pages: [
    {
      k: ['LO SPETTACOLO', 'THE PLAY'],
      t: ['Vivere insieme, incontrarsi mai', 'Living together, never meeting'],
      p: [
        ['Spazio, di Tiziano Rovai, parla di due persone che dividono la stessa casa e si trovano quasi solo attraverso le tracce che lasciano in giro. I Postumi Teatro lo portano al Teatro Comunale di Terricciola il 13 febbraio 2027.', 'Spazio, by Tiziano Rovai, is about two people who share a home and mostly find each other through the traces they leave around. I Postumi Teatro bring it to Teatro Comunale in Terricciola on 13 February 2027.'],
        ['Il manifesto è la loro stanza vista dal soffitto. Lui e lei ci sono, ma vanno cercati.', 'The poster is their room seen from the ceiling. They are both there, you just have to look for them.'],
      ],
      side: { src: 'poster.jpg', alt: 'Final Spazio poster, a bedroom seen from above', cap: ['IL MANIFESTO FINALE', 'THE FINAL POSTER'] },
      narrow: true,
    },
    {
      k: ['IL LETTO', 'THE BED'],
      t: ['Chilometri di piumone', 'Miles of duvet'],
      p: [
        ['Tutto parte da un letto allungato fino a diventare assurdo. Taglia la stanza da cima a fondo, è l’unica grande macchia di colore e misura la distanza meglio di qualsiasi dialogo.', 'It all starts with a bed stretched to the point of absurdity. It cuts the room from top to bottom, it is the only big patch of colour and it measures the distance better than any dialogue.'],
        ['Ai due capi spuntano due teste. Le pieghe del piumone sono arrivate dopo: senza, sembrava una striscia arancione.', 'Two heads peek out at either end. The creases in the duvet came later: without them it looked like an orange stripe.'],
      ],
      side: { src: 'detail-bed.jpg', alt: 'Detail of the orange bed with a sleeping head', cap: ['UNO DEI DUE', 'ONE OF THE TWO'] },
      flip: true,
    },
    {
      k: ['GLI OGGETTI', 'THE OBJECTS'],
      t: ['Le tracce lasciate in giro', 'Traces left around'],
      note: ['Un pigiama per terra, un cardigan sulla sedia, un telescopio ancora nello scatolone, il deumidificatore attaccato alla presa. Ogni cosa dice chi è passato di lì.', 'Pyjamas on the floor, a cardigan on the chair, a telescope still in its box, the dehumidifier plugged into the wall. Each thing says who has been there.'],
      blocks: [
        { cols: 2, ratio: '1 / 1', figs: [
          { src: 'detail-desk.jpg', alt: 'Desk, bookshelf and chair with a green cardigan', cap: ['LA SCRIVANIA', 'THE DESK'] },
          { src: 'detail-objects.jpg', alt: 'Pyjamas, dehumidifier and open door', cap: ['PIGIAMA E DEUMIDIFICATORE', 'PYJAMAS AND DEHUMIDIFIER'] },
        ] },
        { p: ['La scena è costruita in Blender. Diversi modelli 3D sono generati con Meshy, poi sistemati, ricolorati e semplificati perché restassero riconoscibili anche a tratto.', 'The scene is built in Blender. Several 3D models were generated with Meshy, then adjusted, recoloured and simplified so they would stay recognisable as line art.'] },
      ],
    },
    {
      k: ['IL TRATTO', 'THE LINE'],
      t: ['Dal render al disegno', 'From render to drawing'],
      p: [['Le prime prove avevano ombre, grigi e colori realistici. Ho tolto fino a lasciare la linea, i retini e tre tinte. Da lì la stanza ha smesso di sembrare un render e ha cominciato a sembrare una pianta disegnata a mano.', 'The first tests had shadows, greys and realistic colours. I kept removing until only the line, the hatching and three tints were left. That is when the room stopped looking like a render and started looking like a hand-drawn plan.']],
      blocks: [
        { cols: 4, figs: [
          { src: 'v1.jpg', alt: 'First draft with grey shading', cap: ['BOZZA 1', 'DRAFT 1'] },
          { src: 'v6.jpg', alt: 'Draft six with realistic objects', cap: ['BOZZA 6', 'DRAFT 6'] },
          { src: 'v8.jpg', alt: 'Draft eight, black and white line', cap: ['BOZZA 8', 'DRAFT 8'] },
          { src: 'v29.jpg', alt: 'Draft twenty-nine, final colours', cap: ['BOZZA 29', 'DRAFT 29'] },
        ] },
        { palette: [
          { hex: '#D2703A', ink: '#ffffff', name: ['Piumone', 'Duvet'] },
          { hex: '#2F7D4F', ink: '#ffffff', name: ['Pianta', 'Plant'] },
          { hex: '#F2EADB', ink: '#1b1a18', name: ['Parete', 'Wall'] },
          { hex: '#1B1A18', ink: '#ffffff', name: ['Linea', 'Line'] },
        ] },
      ],
    },
    {
      k: ['UN RIPENSAMENTO', 'SECOND THOUGHTS'],
      t: ['Le quote, bocciate', 'The measurements, rejected'],
      p: [
        ['A un certo punto attorno alla stanza c’erano le misure, come nella piantina di un architetto. L’idea reggeva. Sul manifesto le ho odiate, quindi sono sparite.', 'At some point the room had measurements around it, like an architect’s plan. The idea made sense. On the poster I hated them, so they went.'],
        ['Lo spazio si capiva già dal letto.', 'The bed already said everything about space.'],
      ],
      side: { src: 'v15.jpg', alt: 'Draft with architectural measurements around the room', cap: ['BOZZA 15, CON LE QUOTE', 'DRAFT 15, WITH MEASUREMENTS'] },
      narrow: true, flip: true,
    },
  ],
  closing: {
    src: 'detail-objects.jpg', alt: 'The open door',
    t: ['La porta è aperta', 'The door is open'],
    p: [['Ventinove bozze e una porta con la maniglia dal lato giusto. Di Tiziano Rovai, con Federica Bedini e Andrea Colzi.', 'Twenty-nine drafts and a door with the handle on the right side. By Tiziano Rovai, with Federica Bedini and Andrea Colzi.']],
    meta: ['SPAZIO · I POSTUMI TEATRO · 13 FEBBRAIO 2027', 'SPAZIO · I POSTUMI TEATRO · 13 FEBRUARY 2027'],
  },
};
export default study;
