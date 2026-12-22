import type { ModularStudy } from './types';

// Il passaggio dall'occhio all'angelo: raccontato da Gabriele (22/12/2026).
// Il modello 3D dell'occhio è generato con Meshy, dichiarato nel testo.
const study: ModularStudy = {
  running: 'EDIPO RE',
  meta: [['MANIFESTO TEATRALE', 'THEATRE POSTER'], ['KORU TEATRO, PISA', 'KORU TEATRO, PISA'], ['NOVEMBRE 2026', 'NOVEMBER 2026']],
  lead: ['Una creatura rossa tiene un occhio appeso a un filo. Edipo ancora non lo sa.', 'A red creature holds an eye hanging from a thread. Oedipus doesn’t know yet.'],
  pages: [
    {
      k: ['LO SPETTACOLO', 'THE PLAY'],
      t: ['Meglio non vedere', 'Better not to see'],
      p: [
        ['Edipo cerca il colpevole della peste di Tebe e scopre di essere lui. A quel punto si acceca. Koru Teatro ha portato la tragedia di Sofocle al Teatro Sant’Andrea di Pisa il 27, 28 e 29 novembre 2026, con regia e traduzione di Giuseppe Mendicino.', 'Oedipus looks for the culprit behind the plague of Thebes and finds out it is him. Then he blinds himself. Koru Teatro staged Sophocles’ tragedy at Teatro Sant’Andrea in Pisa on 27, 28 and 29 November 2026, directed and translated by Giuseppe Mendicino.'],
        ['Per arrivare al manifesto ho attraversato un occhio, un cielo e diversi colori. Alla fine ha vinto una sfinge.', 'To get to the poster I went through an eye, a sky and several colours. In the end a sphinx won.'],
      ],
      side: { src: 'poster.jpg', alt: 'Final Edipo Re poster with a red winged creature holding an eye', cap: ['IL MANIFESTO FINALE', 'THE FINAL POSTER'] },
      narrow: true,
    },
    {
      k: ["L'OCCHIO", 'THE EYE'],
      t: ['Tutto girava attorno a un occhio', 'Everything revolved around an eye'],
      note: ['La prima strada metteva al centro un occhio e, intorno, un piano astrale: orbite, pianeti, una frase in greco e le sfingi appollaiate sulle linee. Il destino visto come un meccanismo.', 'The first route put an eye at the centre and an astral chart around it: orbits, planets, a line in Greek and sphinxes perched on the lines. Fate as a mechanism.'],
      blocks: [
        { cols: 2, ratio: '3 / 2', figs: [
          { src: 'eye.jpg', alt: '3D eye with an engraved texture', cap: ['L’OCCHIO INCISO', 'THE ENGRAVED EYE'] },
          { src: 'diagram.jpg', alt: 'Astral chart with sphinx silhouettes', cap: ['IL PIANO ASTRALE', 'THE ASTRAL CHART'] },
        ] },
        { p: ['L’occhio è un modello 3D generato con Meshy, che poi ho inclinato, illuminato e ricolorato. Schema e sfingi sono stati ridisegnati ogni volta che cambiava la prospettiva.', 'The eye is a 3D model generated with Meshy, which I then tilted, lit and recoloured. The chart and the sphinxes were redrawn every time the perspective changed.'] },
      ],
    },
    {
      k: ['IL COLORE', 'THE COLOUR'],
      t: ['Sangue, peste, viola', 'Blood, plague, violet'],
      note: ['Ogni palette raccontava un pezzo diverso della tragedia: il rosso per il sangue, un verde malato per la peste di Tebe, poi il viola, più scuro e silenzioso.', 'Each palette told a different part of the tragedy: red for blood, a sickly green for the plague of Thebes, then violet, darker and quieter.'],
      blocks: [{ cols: 4, figs: [
        { src: 'white.jpg', alt: 'First version with a white chart', cap: ['LA PRIMA', 'THE FIRST'] },
        { src: 'red.jpg', alt: 'Red version', cap: ['IL SANGUE', 'BLOOD'] },
        { src: 'plague.jpg', alt: 'Green version', cap: ['LA PESTE', 'THE PLAGUE'] },
        { src: 'violet.jpg', alt: 'Violet version', cap: ['IL VIOLA', 'VIOLET'] },
      ] }],
    },
    {
      k: ['LO SPILLO', 'THE PIN'],
      t: ['Una linea che punge', 'A line that stings'],
      p: [
        ['Nella versione viola uno dei raggi smette di essere tratteggiato. Diventa continuo, prende una testa appuntita a quattro punte e attraversa la pupilla.', 'In the violet version one of the rays stops being dashed. It becomes solid, gets a sharp four-pointed head and runs through the pupil.'],
        ['È lo spillo con cui Edipo si acceca, nascosto dentro il disegno del cielo.', 'It is the pin Oedipus blinds himself with, hidden inside the drawing of the sky.'],
      ],
      side: { src: 'violet.jpg', alt: 'Violet poster with a pin crossing the eye' },
      narrow: true, flip: true,
    },
    {
      k: ["L'ANGELO", 'THE ANGEL'],
      t: ['Il regista voleva una presenza', 'The director wanted a presence'],
      p: [
        ['Il cambio di rotta è stato un desiderio di Giuseppe Mendicino. Voleva dare più spazio a una figura inquietante, capace di incarnare le sfingi della sua rivisitazione.', 'The change of direction was Giuseppe Mendicino’s wish. He wanted to give more room to an unsettling figure, one that could embody the sphinxes of his retelling.'],
        ['Così le sagome che stavano ai margini dello schema sono diventate una creatura sola, enorme, che entra da sinistra. L’occhio è rimasto. Adesso però è lei a decidere quando farlo cadere. La creatura viene da un dipinto di Hirst, che ho rielaborato per il manifesto.', 'So the silhouettes at the edges of the chart became a single, huge creature coming in from the left. The eye stayed. Now, though, she decides when to let it drop. The creature comes from a painting by Hirst, which I reworked for the poster.'],
      ],
      blocks: [{ cols: 1, figs: [{ src: 'detail-angel.jpg', alt: 'Red winged creature with an eye hanging from its claw', cap: ['LA SFINGE E IL SUO FILO', 'THE SPHINX AND HER THREAD'] }] }],
    },
    {
      k: ['LE VERSIONI', 'THE VERSIONS'],
      t: ['Di notte e in verticale', 'By night and in vertical'],
      p: [
        ['Dell’angelo esiste anche una variante notturna, con lo sfondo viola e la figura in grigio. Per il manifesto è rimasto il rosso, che si stacca meglio dal verde del fondo.', 'There is also a night-time variant of the angel, with a violet background and the figure in grey. For the poster the red stayed, since it stands out better against the green behind it.'],
      ],
      blocks: [{ cols: 3, ratio: '5 / 7', fit: 'contain', figs: [
        { src: 'poster.jpg', alt: 'Final poster', cap: ['IL MANIFESTO', 'THE POSTER'] },
        { src: 'angel-violet.jpg', alt: 'Violet variant of the angel poster', cap: ['LA VARIANTE VIOLA', 'THE VIOLET VARIANT'] },
        { src: 'story.jpg', alt: 'Instagram story version', cap: ['LA STORIA INSTAGRAM', 'THE INSTAGRAM STORY'] },
      ] }],
    },
  ],
  closing: {
    src: 'eye.jpg', alt: 'The engraved eye',
    t: ['Ti sta guardando', 'It is looking at you'],
    p: [['Regia e traduzione di Giuseppe Mendicino, assistenza alla regia di Lorella Lorenzin, costumi di Lucrezia Carosi.', 'Directed and translated by Giuseppe Mendicino, assistant director Lorella Lorenzin, costumes by Lucrezia Carosi.']],
    meta: ['EDIPO RE · KORU TEATRO · 2026', 'EDIPO RE · KORU TEATRO · 2026'],
  },
};
export default study;
