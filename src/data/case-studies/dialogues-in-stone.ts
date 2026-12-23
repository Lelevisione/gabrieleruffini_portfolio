import type { ModularStudy } from './types';

// Fatti dai girati e dai montaggi originali (21-28 gennaio 2025), dalla nota
// "shot da fare" e dal film definitivo. Le tre persone non sono nominate.
const study: ModularStudy = {
  running: 'DIALOGUES IN STONE',
  meta: [['FILM PER IL MUDAC', 'FILM FOR MUDAC'], ['CAMPAGNA “LO VISITO”', '“LO VISITO” CAMPAIGN'], ['CARRARA, 2025', 'CARRARA, 2025']],
  lead: ['Trenta secondi, tre ragazzi e un museo pieno di marmo. Le opere sono le più brave a stare ferme.', 'Thirty seconds, three young people and a museum full of marble. The works are the best at standing still.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Il museo dietro casa', 'The museum round the corner'],
      p: [
        ['Il mudaC è il Museo delle Arti di Carrara. In collaborazione con il museo ho realizzato un film breve per la campagna «Lo visito», da far girare sui social.', 'mudaC is Carrara’s Museum of Arts. Working with the museum, I made a short film for its “Lo visito” (“I visit it”) campaign, meant for social media.'],
        ['A Carrara il marmo è la cosa più normale del mondo e forse per questo si smette di guardarlo. Così ho messo al centro dei ragazzi, e ho lasciato che fossero loro a stare davanti alle opere. Idea, riprese, regia e montaggio sono miei.', 'In Carrara marble is the most ordinary thing in the world, which may be why people stop looking at it. So I put young people at the centre and let them stand in front of the works. Concept, filming, directing and editing are mine.'],
      ],
      side: { src: 'marble.jpg', alt: 'Close-up of thin layered marble sheets', cap: ['MARMO, DA VICINO', 'MARBLE, UP CLOSE'] },
      blocks: [{ stats: [
        { v: '30 s', l: ['di film', 'of film'] },
        { v: '42 min', l: ['di girato', 'of footage'] },
        { v: '~300', l: ['clip tra cui scegliere', 'clips to choose from'] },
        { v: '3', l: ['ragazzi davanti alla camera', 'young people on camera'] },
      ] }],
    },
    {
      k: ['LE RIPRESE', 'THE SHOOT'],
      t: ['Quattro righe nelle note del telefono', 'Four lines in a phone note'],
      p: [
        ['Il piano di lavorazione era questo. Camminata dritta, camminata con curva, fisso, inclinazione forte verso la camera. Quattro movimenti, uguali per tutti e tre.', 'This was the shooting plan. Walk straight, walk and turn, stand and lean, lean hard towards the camera. Four moves, the same for all three.'],
        ['Ripetere gli stessi gesti con persone diverse rende il montaggio molto più facile: puoi tagliare da uno all’altro e il movimento continua.', 'Repeating the same gestures with different people makes editing far easier: you can cut from one to another and the movement carries on.'],
      ],
      side: { src: 'shotlist.jpg', alt: 'Phone note titled “shot da fare” with four shots', cap: ['LA NOTA ORIGINALE', 'THE ORIGINAL NOTE, “SHOTS TO DO”'] },
      blocks: [{ cols: 3, ratio: '16 / 9', figs: [
        { src: 'walk-a.jpg', alt: 'A young woman walking through the cloister', cap: ['LA PRIMA CAMMINATA', 'THE FIRST WALK'] },
        { src: 'walk-b.jpg', alt: 'A young man walking through the cloister', cap: ['LA SECONDA', 'THE SECOND'] },
        { src: 'walk-c.jpg', alt: 'Another young woman walking through the cloister', cap: ['LA TERZA', 'THE THIRD'] },
      ] }],
    },
    {
      k: ['IL FILM', 'THE FILM'],
      t: ['Prima il silenzio, poi le facce', 'Silence first, then faces'],
      note: ['La prima inquadratura dura sei secondi, un quinto del film. Una persona di spalle guarda una cava su uno schermo. Per i social è un’eternità, ma serve a entrare al buio.', 'The first shot lasts six seconds, a fifth of the film. Someone seen from behind watches a quarry on a screen. On social media that is an eternity, but it lets you walk in from the dark.'],
      blocks: [
        { cols: 3, ratio: '16 / 9', figs: [
          { src: 'hero.jpg', alt: 'Silhouette in front of a screen showing a marble quarry', cap: ['00:00 · IL BUIO', '00:00 · THE DARK'] },
          { src: 'title.jpg', alt: 'mudaC logo with the word presenta', cap: ['00:06 · IL TITOLO', '00:06 · THE TITLE'] },
          { src: 'walk-b.jpg', alt: 'Walking through the cloister', cap: ['00:08 · IL CHIOSTRO', '00:08 · THE CLOISTER'] },
          { src: 'portrait.jpg', alt: 'A young man in a pink jumper looking at the camera', cap: ['00:11 · IL RITRATTO', '00:11 · THE PORTRAIT'] },
          { src: 'marble.jpg', alt: 'Layered marble sculpture', cap: ['00:13 · IL MARMO', '00:13 · THE MARBLE'] },
          { src: 'close.jpg', alt: 'A young woman leaning towards the camera', cap: ['00:27 · DA VICINO', '00:27 · UP CLOSE'] },
        ] },
      ],
    },
    {
      k: ['I DIALOGHI', 'THE DIALOGUES'],
      t: ['Metà persona, metà opera', 'Half person, half artwork'],
      note: ['È la parte che dà il titolo al progetto. Lo schermo si divide, da un lato c’è chi guarda e dall’altro la materia. Una curva, una piega o un colore bastano a farli sembrare parenti.', 'This is the part that gives the project its title. The screen splits, with the viewer on one side and the material on the other. A curve, a fold or a colour is enough to make them look related.'],
      blocks: [{ cols: 2, ratio: '16 / 9', figs: [
        { src: 'pair-1.jpg', alt: 'Young woman beside a black figure bent over a zodiac wheel', cap: ['LINEE NERE E LINEE NERE', 'BLACK LINES AND BLACK LINES'] },
        { src: 'pair-2.jpg', alt: 'Young woman beside a faceted brown sculpture', cap: ['MORBIDO E SPIGOLOSO', 'SOFT AND ANGULAR'] },
        { src: 'pair-3.jpg', alt: 'Young woman beside a coloured engraving on marble', cap: ['LO SGUARDO IN ALTO', 'EYES UP'] },
        { src: 'pair-4.jpg', alt: 'Young woman beside a smooth green surface', cap: ['VERDE SU VERDE', 'GREEN ON GREEN'] },
        { src: 'pair-5.jpg', alt: 'Young man beside carved dark vertical strips', cap: ['DRITTO E ANNODATO', 'STRAIGHT AND KNOTTED'] },
        { src: 'pair-6.jpg', alt: 'Young man beside curved grooves in marble', cap: ['BRACCIA CONSERTE, CURVE APERTE', 'FOLDED ARMS, OPEN CURVES'] },
      ] }],
    },
    {
      k: ['LE PAROLE', 'THE WORDS'],
      t: ['Cinque frasi e una firma', 'Five lines and a signature'],
      note: ['Le voci sono registrate a parte e montate sopra le immagini. Nessuno muove le labbra: si guardano le opere e intanto si sente cosa pensa chi le guarda.', 'The voices were recorded separately and laid over the pictures. Nobody moves their lips: you look at the works while hearing what the viewers think.'],
      blocks: [{ cols: 3, cards: [
        { t: ['«Visitare il mudaC è un’esperienza unica.»', '“Visiting mudaC is a unique experience.”'], p: ['Si apre nel modo più semplice.', 'It opens in the simplest way.'] },
        { t: ['«Mi emoziona vedere come l’arte contemporanea riesca a dialogare con la tradizione millenaria del marmo di Carrara.»', '“It moves me to see contemporary art in dialogue with Carrara’s age-old marble tradition.”'], p: ['Il tema del film, detto per intero.', 'The theme of the film, said in full.'] },
        { t: ['«Ogni volta che entro al mudaC mi sento ispirata.»', '“Every time I walk into mudaC I feel inspired.”'], p: ['Dal museo alla persona.', 'From the museum to the person.'] },
        { t: ['«È il posto perfetto per nutrire la mia passione.»', '“It’s the perfect place to feed my passion.”'], p: ['Per chi l’arte la studia o la fa.', 'For those who study art, or make it.'] },
        { t: ['«Qui mi sento parte di una storia straordinaria.»', '“Here I feel part of an extraordinary story.”'], p: ['La frase che prepara la chiusura.', 'The line that sets up the ending.'] },
        { t: ['«mudaC. Lo visito.»', '“mudaC. Lo visito.”'], p: ['La firma della campagna, in tre parole.', 'The campaign’s signature, in three words.'] },
      ] }],
    },
    {
      k: ['RIMASTI FUORI', 'LEFT OUT'],
      t: ['Quarantuno minuti e mezzo nel cassetto', 'Forty-one and a half minutes in a drawer'],
      note: ['Ho filmato molto del museo, poi trenta secondi sono trenta secondi. Queste inquadrature non sono entrate nel film, e un po’ mi dispiace per la barca col motore.', 'I filmed a lot of the museum, but thirty seconds are thirty seconds. These shots didn’t make it into the film, and I do feel sorry for the boat with a motor.'],
      blocks: [
        { cols: 3, ratio: '16 / 9', figs: [
          { src: 'out-boat.jpg', alt: 'A pale boat sculpture with an outboard motor', cap: ['LA BARCA COL MOTORE', 'THE BOAT WITH A MOTOR'] },
          { src: 'out-cloth.jpg', alt: 'White marble carved like folded fabric', cap: ['IL MARMO STROPICCIATO', 'CRUMPLED MARBLE'] },
          { src: 'out-face.jpg', alt: 'Face of a stone sculpture', cap: ['IL PRIMO PIANO', 'THE CLOSE-UP'] },
          { src: 'out-bronze.jpg', alt: 'Dark crouching figure', cap: ['LA FIGURA A TERRA', 'THE CROUCHING FIGURE'] },
          { src: 'out-yellow.jpg', alt: 'Marble blocks with a glowing yellow opening', cap: ['LA PORTA GIALLA', 'THE YELLOW DOOR'] },
          { src: 'out-room.jpg', alt: 'Museum room with sculptures and a chequered floor', cap: ['LA SALA', 'THE ROOM'] },
        ] },
        { cols: 3, cards: [
          { tag: '21.01', t: ['Le opere', 'The works'], p: ['Primo giro di riprese in museo, con dettagli e superfici.', 'First round of filming in the museum, with details and surfaces.'] },
          { tag: '25.01', t: ['I ragazzi', 'The people'], p: ['La sera c’è già un primo montaggio di 26 secondi.', 'By the evening there is already a first cut, 26 seconds long.'] },
          { tag: '28.01', t: ['Il definitivo', 'The final cut'], p: ['Un pomeriggio di versioni una dietro l’altra, fino ai trenta secondi giusti.', 'An afternoon of one version after another, down to the right thirty seconds.'] },
        ] },
      ],
    },
  ],
  closing: {
    src: 'close.jpg',
    alt: 'Last portrait of the film',
    t: ['Lo visito anch’io', 'I visit it too'],
    p: [
      ['Il film completo è in cima alla pagina, e conviene alzare il volume.', 'The full film is at the top of the page, and it’s worth turning the volume up.'],
      ['Mi è rimasta l’abitudine di cercare somiglianze tra i visitatori e le opere. Funziona in quasi tutti i musei, con discrezione.', 'I’ve kept the habit of looking for resemblances between visitors and artworks. It works in almost any museum, if you’re discreet.'],
    ],
    meta: ['IDEA, RIPRESE, REGIA E MONTAGGIO: GABRIELE RUFFINI', 'CONCEPT, FILMING, DIRECTING AND EDITING: GABRIELE RUFFINI'],
  },
};
export default study;
