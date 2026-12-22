import type { ModularStudy } from './types';

// Testi dei laboratori presi dal pieghevole.
const study: ModularStudy = {
  running: "L'ALVEARE",
  meta: [['PIEGHEVOLE E IDENTITÀ', 'BROCHURE AND IDENTITY'], ['SERVIZIO CIVILE UNIVERSALE, MASSA', 'NATIONAL CIVIL SERVICE, MASSA'], ['2023', '2023']],
  lead: ['Sei un bambino tra gli otto e gli undici anni? Entra nell’Alveare!', 'Are you a kid between eight and eleven? Step into the Beehive!'],
  pages: [
    {
      k: ['IL PROGETTO', 'THE PROJECT'],
      t: ['Tre laboratori, un solo sciame', 'Three workshops, one swarm'],
      p: [
        ['Nel 2023 facevo il Servizio Civile a Massa. Con gli altri volontari abbiamo messo insieme tre laboratori gratuiti per bambini, che finivano tutti nello stesso spettacolo.', 'In 2023 I was doing National Civil Service in Massa. With the other volunteers we put together three free workshops for children, all leading to the same final show.'],
        ['Io ho curato la comunicazione, a partire dal pieghevole. Il tema era l’alveare: tante api con compiti diversi, tutte indispensabili.', 'I took care of communication, starting with the brochure. The theme was the beehive: many bees with different jobs, all of them essential.'],
      ],
      side: { src: 'mockup.jpg', alt: 'Folded brochure, outside and inside', cap: ['IL PIEGHEVOLE, FUORI E DENTRO', 'THE BROCHURE, OUTSIDE AND INSIDE'] },
    },
    {
      k: ['I LABORATORI', 'THE WORKSHOPS'],
      t: ['A ogni ape il suo mestiere', 'Every bee has a job'],
      note: ['Ogni attività prende il nome da un ruolo vero dell’alveare. Per i bambini è un gioco, per i genitori un modo semplice per orientarsi.', 'Each activity is named after a real role in the hive. For the kids it is a game, for parents an easy way to find their bearings.'],
      blocks: [{ cols: 3, cream: true, cards: [
        { t: ['Le api guardiane', 'The guard bees'], p: ['Il laboratorio teatrale: esercizi, improvvisazione e un copione inventato da loro.', 'The theatre workshop: exercises, improvisation and a script the kids made up themselves.'] },
        { t: ['Le api ceraiole', 'The wax bees'], p: ['Il laboratorio artistico: materiali di riciclo che diventano scenografie.', 'The art workshop: recycled materials turned into stage sets.'] },
        { t: ['Le api ventilatrici', 'The fanning bees'], p: ['Il laboratorio musicale: ritmo, dizione e un coro per vincere la timidezza.', 'The music workshop: rhythm, diction and a choir to beat shyness.'] },
      ] }],
    },
    {
      k: ['IL PIEGHEVOLE', 'THE BROCHURE'],
      t: ['Miele che cola, testi che restano', 'Dripping honey, text that sticks'],
      p: [
        ['C’erano molte cose da dire: orari, contatti, enti coinvolti, tre programmi. Il rischio era un foglio che nessun bambino avrebbe mai aperto.', 'There was a lot to say: times, contacts, partner organisations, three programmes. The risk was a sheet of paper no kid would ever open.'],
        ['Ho diviso il testo in celle e l’ho alternato a esagoni illustrati, con il giallo a tenere tutto insieme. Il miele che cola dall’alto è la prima cosa che si vede.', 'I split the text into cells and alternated it with illustrated hexagons, with yellow holding everything together. The honey dripping from the top is the first thing you see.'],
      ],
      side: { src: 'spread.jpg', alt: 'The open brochure, both sides', cap: ['APERTO, SUI DUE LATI', 'OPEN, BOTH SIDES'] },
      narrow: true, flip: true,
    },
    {
      k: ['LA GRIGLIA', 'THE GRID'],
      t: ['Un esagono senza fustella', 'A hexagon without the die-cut'],
      note: ['L’idea iniziale era tagliare il pieghevole a forma di cella. Il budget ha detto di no, quindi l’esagono è entrato nell’impaginazione: cornici, sfondo, illustrazioni.', 'The first idea was to cut the brochure into the shape of a cell. The budget said no, so the hexagon moved into the layout: frames, background, illustrations.'],
      blocks: [
        { cols: 3, figs: [
          { src: 'workshop-theatre.jpg', alt: 'Theatre workshop panel' },
          { src: 'workshop-art.jpg', alt: 'Art workshop panel' },
          { src: 'workshop-music.jpg', alt: 'Music workshop panel' },
        ] },
        { palette: [
          { hex: '#F5A92F', ink: '#161616', name: ['Miele', 'Honey'] },
          { hex: '#FFC861', ink: '#161616', name: ['Cera', 'Wax'] },
          { hex: '#FFFFFF', ink: '#161616', name: ['Carta', 'Paper'] },
          { hex: '#161616', ink: '#ffffff', name: ['Ape', 'Bee'] },
        ] },
      ],
    },
  ],
  closing: {
    src: 'mockup.jpg', alt: 'The brochure, folded',
    t: ['Gratuiti, e si vede', 'Free, and proud of it'],
    p: [['Qui la grafica doveva servire davvero a qualcuno. Se un bambino apriva il foglio per seguire il miele, il resto lo leggevano i genitori.', 'Here design really had to be useful to someone. If a kid opened the sheet to follow the honey, the parents would read the rest.']],
    meta: ["L'ALVEARE · CENTRO GIOVANILE MASSA · 2023", "L'ALVEARE · MASSA YOUTH CENTRE · 2023"],
  },
};
export default study;
