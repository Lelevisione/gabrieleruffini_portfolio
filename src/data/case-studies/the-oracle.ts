import type { ModularStudy } from './types';

// Fatti verificati sulla web app online e nel suo codice (23/12/2026):
// 47 risposte, 3 secondi di attesa, estrazione casuale, cronologia di sessione.
const study: ModularStudy = {
  running: 'THE ORACLE',
  meta: [['WEB APP', 'WEB APP'], ['PROGETTO PERSONALE', 'PERSONAL PROJECT'], ['2026', '2026']],
  lead: ['Fai una domanda, tocca la sfera, aspetta tre secondi. La risposta arriva dal caso, che però si è vestito bene.', 'Ask a question, touch the sphere, wait three seconds. The answer comes from pure chance, which has dressed up for the occasion.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Una Magic 8-Ball con più scena', 'A Magic 8-Ball with better lighting'],
      p: [
        ['La Magic 8-Ball è una palla di plastica che risponde a caso, e tutti la scuotono lo stesso. Mi interessava quel momento lì: sai che non può sapere niente, eppure leggi la risposta con attenzione.', 'The Magic 8-Ball is a plastic ball that answers at random, and everybody shakes it anyway. That was the moment I cared about: you know it can’t know anything, and you still read the answer closely.'],
        ['The Oracle prende lo stesso meccanismo e gli costruisce intorno un piccolo rito. Una sfera viola, una domanda scritta da te, un’attesa, una profezia. Funziona nel browser, senza iscriversi a niente.', 'The Oracle takes the same mechanism and builds a small rite around it. A purple sphere, a question in your own words, a wait, a prophecy. It runs in the browser, with nothing to sign up for.'],
      ],
      side: { src: 'hire.jpg', alt: 'The Oracle answers the question “will they hire me?”', cap: ['LA DOMANDA CHE FANNO TUTTI', 'THE QUESTION EVERYONE ASKS'] },
      blocks: [{ stats: [
        { v: '47', l: ['risposte possibili', 'possible answers'] },
        { v: '3 s', l: ['di attesa, sempre', 'of waiting, every time'] },
        { v: '1 / 47', l: ['probabilità della profezia d’oro', 'odds of the golden prophecy'] },
        { v: '0', l: ['account da creare', 'accounts to create'] },
      ] }],
    },
    {
      k: ['IL RITUALE', 'THE RITUAL'],
      t: ['Quattro gesti, sempre in fila', 'Four gestures, always in order'],
      note: ['In ogni momento c’è una sola cosa da fare. Lo sfondo resta fermo dov’è e i pannelli gli passano davanti.', 'At any moment there is only one thing to do. The background stays where it is and the panels pass in front of it.'],
      blocks: [
        { cols: 2, ratio: '4 / 3', figs: [
          { src: 'hero.jpg', alt: 'The purple crystal sphere on the opening screen', cap: ['1. LA SFERA', '1. THE SPHERE'] },
          { src: 'ask.jpg', alt: 'The panel where you type your question', cap: ['2. LA DOMANDA', '2. THE QUESTION'] },
          { src: 'wait.jpg', alt: 'The sphere wobbling with small sparkles inside', cap: ['3. L’ATTESA', '3. THE WAIT'] },
          { src: 'answer.jpg', alt: 'The card with the question and the prophecy', cap: ['4. LA PROFEZIA', '4. THE PROPHECY'] },
        ] },
        { cols: 4, cards: [
          { t: ['Tocca', 'Touch'], p: ['La sfera è il pulsante. Si ingrandisce un poco al passaggio del mouse, si schiaccia al clic.', 'The sphere is the button. It grows slightly on hover and squeezes on click.'] },
          { t: ['Chiedi', 'Ask'], p: ['Il cursore è già nel campo. Senza domanda il bottone resta spento: l’oracolo non lavora a vuoto.', 'The cursor is already in the field. With no question the button stays off: the oracle doesn’t work for nothing.'] },
          { t: ['Aspetta', 'Wait'], p: ['Il pannello sparisce e la sfera comincia a muoversi.', 'The panel goes away and the sphere starts moving.'] },
          { t: ['Leggi', 'Read'], p: ['La tua domanda torna in corsivo, sopra la risposta. Così le due cose si parlano.', 'Your question comes back in italics above the answer, so the two can talk to each other.'] },
        ] },
      ],
    },
    {
      k: ["L'ATTESA", 'THE WAIT'],
      t: ['Tre secondi che non servono a niente', 'Three seconds that do nothing'],
      p: [
        ['La risposta si potrebbe mostrare subito, non c’è nessun calcolo da finire. Ho messo tre secondi di attesa perché una profezia istantanea non è credibile.', 'The answer could appear at once, there is no calculation to finish. I put in a three-second wait because an instant prophecy is hard to believe.'],
        ['Nel frattempo la sfera oscilla e dodici scintille partono una dopo l’altra dal centro, come le ore su un orologio. Intorno galleggia un po’ di polvere luminosa, che c’era già prima e che quasi non si nota.', 'Meanwhile the sphere sways and twelve sparkles leave the centre one after another, like the hours on a clock. A little glowing dust floats around it. It was there all along and you barely notice.'],
      ],
      side: { src: 'wait.jpg', alt: 'Sparkles circling inside the sphere during the wait', cap: ['DODICI SCINTILLE, UNA ALLA VOLTA', 'TWELVE SPARKLES, ONE AT A TIME'] },
      flip: true,
    },
    {
      k: ['LE RISPOSTE', 'THE ANSWERS'],
      t: ['Vaghe quanto basta', 'Exactly vague enough'],
      note: ['Una buona profezia deve andare bene per un colloquio, un amore e un esame di latino. Le frasi sono in inglese, come tutta l’interfaccia.', 'A good prophecy has to work for a job interview, a crush and a Latin exam. The lines are in English, like the rest of the interface.'],
      blocks: [{ cols: 3, cards: [
        { tag: 'YES', t: ['“The cosmos whisper: Yes, absolutely”', '“The cosmos whisper: Yes, absolutely”'], p: ['Per chi aveva già deciso e cercava solo un complice.', 'For people who had already decided and just wanted an accomplice.'] },
        { tag: 'NO', t: ['“The spirits say: Not at this time”', '“The spirits say: Not at this time”'], p: ['Un no educato. Gli spiriti lavorano nelle risorse umane.', 'A polite no. The spirits work in human resources.'] },
        { tag: 'MAYBE', t: ['“The fates are still deciding”', '“The fates are still deciding”'], p: ['Ripassa più tardi.', 'Come back later.'] },
        { tag: 'STARS', t: ['“Mercury retrograde advises patience”', '“Mercury retrograde advises patience”'], p: ['Mercurio retrogrado non poteva mancare.', 'Mercury in retrograde had to be in there.'] },
        { tag: 'CHILLS', t: ['“A shadow from your past returns bearing gifts”', '“A shadow from your past returns bearing gifts”'], p: ['Dipende molto da chi è l’ombra.', 'A lot depends on whose shadow it is.'] },
        { tag: 'DOORS', t: ['“A door will open when you least expect”', '“A door will open when you least expect”'], p: ['Vale anche per l’ascensore.', 'This also applies to lifts.'] },
      ] }],
    },
    {
      k: ["LA PROFEZIA D'ORO", 'THE GOLDEN PROPHECY'],
      t: ['Una volta su quarantasette', 'One time in forty-seven'],
      p: [
        ['Tra le risposte ce n’è una diversa. Quando esce, il viola diventa oro, compare una corona, un riflesso attraversa il riquadro e cinquanta puntini gialli salgono sullo sfondo.', 'One of the answers is different. When it comes up, purple turns to gold, a crown appears, a reflection sweeps across the card and fifty yellow dots rise in the background.'],
        ['Nessuno ti avvisa che esiste. Se la trovi, la sorpresa è tutta tua, e uno screenshot se lo merita.', 'Nobody tells you it exists. If you find it, the surprise is all yours, and it is worth a screenshot.'],
      ],
      side: { src: 'golden.jpg', alt: 'The golden prophecy card with a crown', cap: ['LA RISPOSTA PIÙ RARA', 'THE RAREST ANSWER'] },
    },
    {
      k: ['LA CRONOLOGIA', 'THE HISTORY'],
      t: ['L’oracolo ricorda, ma per poco', 'The oracle remembers, briefly'],
      p: [
        ['Dal menu in alto si apre il pannello Fortune History, con domande, risposte e orario. È il posto dove scopri di aver chiesto la stessa cosa quattro volte.', 'The menu at the top opens the Fortune History panel, with questions, answers and times. It is where you find out you asked the same thing four times.'],
        ['Le profezie vivono finché la pagina resta aperta. Quando la chiudi spariscono, e con loro le domande che era meglio non fare.', 'The prophecies live as long as the page is open. Close it and they are gone, along with the questions you shouldn’t have asked.'],
      ],
      side: { src: 'history.jpg', alt: 'The Fortune History panel with two past prophecies', cap: ['FORTUNE HISTORY', 'FORTUNE HISTORY'] },
      flip: true,
    },
    {
      k: ['I COLORI', 'THE COLOURS'],
      t: ['Una notte quasi tutta viola', 'A night that is mostly purple'],
      note: ['Il fondo va dall’indaco al nero e la sfera è l’unica fonte di luce. L’oro è riservato alla profezia rara: se lo vedessi in giro prima, non varrebbe più niente.', 'The background goes from indigo to black and the sphere is the only source of light. Gold is kept for the rare prophecy: if you saw it earlier, it would be worth nothing.'],
      blocks: [{ palette: [
        { hex: '#211A4E', ink: '#f3e8ff', name: ['Cielo', 'Sky'] },
        { hex: '#3C0666', ink: '#f3e8ff', name: ['Velluto', 'Velvet'] },
        { hex: '#7B1EC5', ink: '#ffffff', name: ['Sfera', 'Sphere'] },
        { hex: '#990FFB', ink: '#ffffff', name: ['Bottone', 'Button'] },
        { hex: '#A97939', ink: '#1c0f00', name: ['Profezia', 'Prophecy'] },
      ] }],
    },
    {
      k: ['SUL TELEFONO', 'ON THE PHONE'],
      t: ['Una sfera da pollice', 'A thumb-sized sphere'],
      p: [
        ['Sul telefono la sfera si riduce ma resta al centro, dove arriva il pollice. I pannelli occupano quasi tutta la larghezza e il bottone è abbastanza grande da non sbagliarlo.', 'On a phone the sphere shrinks but stays in the middle, where your thumb is. The panels take almost the full width and the button is big enough not to miss.'],
      ],
      side: { src: 'phones.webp', alt: 'The Oracle on a phone: the sphere and the question panel', cap: ['LA SFERA E LA DOMANDA', 'THE SPHERE AND THE QUESTION'] },
    },
  ],
  closing: {
    src: 'answer.jpg',
    alt: 'A prophecy from The Oracle',
    t: ['Chiedi pure', 'Go ahead, ask'],
    p: [
      ['È un progetto piccolo e l’ho fatto per divertirmi. Mi ha insegnato quanto pesa il tempo in un’interfaccia: tre secondi messi al punto giusto cambiano il valore di una frase presa a caso.', 'It is a small project and I made it for fun. It taught me how much time weighs in an interface: three seconds in the right place change the value of a random sentence.'],
      ['La sfera è online. Il bottone per provarla è in cima alla pagina.', 'The sphere is online. The button to try it is at the top of the page.'],
    ],
    meta: ['PROGETTO, INTERFACCIA E MOVIMENTO: GABRIELE RUFFINI', 'CONCEPT, INTERFACE AND MOTION: GABRIELE RUFFINI'],
  },
};
export default study;
