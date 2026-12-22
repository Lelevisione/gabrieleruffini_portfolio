import type { ModularStudy } from './types';

// Fatti dalla documentazione del progetto (dicembre 2025) e dal codice.
const study: ModularStudy = {
  running: 'COOKING PYTHON',
  meta: [['APP DESKTOP', 'DESKTOP APP'], ['CON FRANCESCO PISCOPO', 'WITH FRANCESCO PISCOPO'], ['2025', '2025']],
  lead: ['Una dispensa da tenere in ordine, un pitone col cappello da chef e un sacco di rosa.', 'A pantry to keep in order, a python in a chef’s hat and a lot of pink.'],
  pages: [
    {
      k: ['IL PROGETTO', 'THE PROJECT'],
      t: ['Cosa c’è in dispensa?', 'What’s in the pantry?'],
      p: [
        ['Cooking Python è un’app desktop per gestire la dispensa di casa. Aggiungi gli ingredienti, crei le ricette e scopri subito se hai tutto quello che serve per prepararle.', 'Cooking Python is a desktop app for managing your pantry at home. You add ingredients, create recipes and find out right away whether you have everything you need.'],
        ['È il terzo assegnamento di un corso di Python, fatto insieme a Francesco Piscopo. La consegna chiedeva un’interfaccia grafica in tkinter e lasciava libero l’aspetto. Ne abbiamo approfittato.', 'It was the third assignment of a Python course, made together with Francesco Piscopo. The brief asked for a graphical interface in tkinter and left the look up to us. We took full advantage.'],
      ],
      side: { src: 'app-recipes.jpg', alt: 'The recipe book window with a Sacher cake selected', cap: ['IL RICETTARIO', 'THE RECIPE BOOK'] },
      blocks: [{ cols: 3, cards: [
        { t: ['Tieni il conto', 'Keep count'], p: ['Ogni ingrediente ha la sua scheda con quantità, calorie e costo.', 'Every ingredient has its own card with quantity, calories and cost.'] },
        { t: ['Verifica', 'Check'], p: ['L’app confronta ricetta e dispensa e ti dice cosa manca, con la quantità precisa.', 'The app compares recipe and pantry and tells you what is missing, down to the exact amount.'] },
        { t: ['Prepara', 'Cook'], p: ['Quando cucini, la dispensa si aggiorna da sola. Puoi salvarla su file e riprenderla dopo.', 'When you cook, the pantry updates itself. You can save it to a file and pick it up later.'] },
      ] }],
    },
    {
      k: ['LO STILE', 'THE STYLE'],
      t: ['Fare amicizia con i limiti', 'Making friends with the limits'],
      p: [
        ['tkinter disegna finestre che sembrano uscite da un altro decennio. Invece di nasconderlo, ci siamo chiesti quale decennio fosse, ed erano gli anni del Nintendo DS.', 'tkinter draws windows that look like they come from another decade. Rather than hide it, we asked ourselves which decade that was, and it was the Nintendo DS years.'],
        ['Da lì arrivano i pixel, la mascotte e il titolo, che è un omaggio a Cooking Mama.', 'That is where the pixels, the mascot and the title come from. The title is a tribute to Cooking Mama.'],
      ],
      side: { src: 'mascot.webp', alt: 'Pixel art python mascot with chef hat and spoon' },
      narrow: true, flip: true,
    },
    {
      k: ['DUE LOGHI', 'TWO LOGOS'],
      t: ['Così sai in che stanza sei', 'So you know which room you’re in'],
      p: [['La dispensa ha il pitone su quadretti rosa. Il ricettario ha un quaderno su quadretti arancioni. Due finestre, due testate: basta il colore per orientarsi.', 'The pantry has the python on pink checks. The recipe book has a notebook on orange checks. Two windows, two headers: the colour alone tells you where you are.']],
      blocks: [{ cols: 1, figs: [
        { src: 'header-pantry.jpg', alt: 'Pink checkered header with the Cooking Python logo', cap: ['LA DISPENSA', 'THE PANTRY'] },
        { src: 'header-recipes.jpg', alt: 'Orange checkered header with the recipe book logo', cap: ['IL RICETTARIO', 'THE RECIPE BOOK'] },
      ] }],
    },
    {
      k: ['LE ICONE', 'THE ICONS'],
      t: ['Dall’aceto allo zucchero', 'From vinegar to sugar'],
      note: ['Ogni ingrediente e ogni ricetta ha la sua icona. Se aggiungi qualcosa che non conosciamo, l’app mostra un’immagine di riserva e va avanti senza bloccarsi.', 'Every ingredient and every recipe has its own icon. Add something we did not plan for and the app shows a backup image and carries on without crashing.'],
      blocks: [{ cols: 3, figs: [
        { src: 'icons-1.jpg', alt: 'First set of food icons' },
        { src: 'icons-2.jpg', alt: 'Second set of food icons' },
        { src: 'icons-3.jpg', alt: 'Third set of food icons' },
      ] }],
    },
    {
      k: ['LA PALETTE', 'THE PALETTE'],
      t: ['Tutto il colore in una classe', 'All the colour in one class'],
      p: [['Colori e font stanno in una sola classe, Stile, che funziona come un foglio CSS. Cambi un valore lì e cambia tutta l’app. È la parte noiosa che permette di divertirsi con il resto.', 'Colours and fonts live in a single class, Stile, which works like a CSS file. Change one value there and the whole app follows. It is the boring part that makes the fun part possible.']],
      blocks: [{ palette: [
        { hex: '#E895BF', ink: '#3a1f12', name: ['Sfondo', 'Background'] },
        { hex: '#F2BC42', ink: '#3a1f12', name: ['Schede', 'Cards'] },
        { hex: '#B56A3F', ink: '#ffffff', name: ['Bottoni', 'Buttons'] },
        { hex: '#8C3B1F', ink: '#ffffff', name: ['Premuto', 'Pressed'] },
        { hex: '#C3663E', ink: '#ffffff', name: ['Bordi', 'Borders'] },
        { hex: '#3A1F12', ink: '#ffffff', name: ['Testo', 'Text'] },
      ] }],
    },
    {
      k: ['USABILITÀ', 'USABILITY'],
      t: ['Le uova ci sono già', 'You already have eggs'],
      note: ['I messaggi di errore dicono cosa è successo davvero. Se provi ad aggiungere le uova due volte, l’app ti risponde che le uova ci sono già.', 'Error messages say what actually happened. Try to add eggs twice and the app tells you the eggs are already there.'],
      blocks: [
        { cols: 3, ratio: '5 / 6', figs: [
          { src: 'app-error.jpg', alt: 'Error window saying the ingredient is already in the recipe', cap: ['ERRORI CHE SI CAPISCONO', 'ERRORS THAT MAKE SENSE'] },
          { src: 'app-details.jpg', alt: 'Ingredient cards showing calories and cost', cap: ['DETTAGLI SOLO SE CLICCHI', 'DETAILS ONLY IF YOU CLICK'] },
          { src: 'app-pantry.jpg', alt: 'Small window for adding a quantity over the pantry', cap: ['LA DISPENSA RESTA VISIBILE', 'THE PANTRY STAYS IN VIEW'] },
        ] },
        { p: ['Quando si apre una finestra il cursore è già nel primo campo, quindi si comincia a scrivere senza toccare il mouse.', 'When a window opens the cursor is already in the first field, so you can start typing without touching the mouse.'] },
      ],
    },
  ],
  closing: {
    src: 'logo.webp', alt: 'Cooking Python logo with mascot',
    t: ['È pronto!', 'Dinner’s ready!'],
    p: [['Un esercizio di programmazione che ci è scappato di mano, nel senso migliore. Per me è la prova che un’interfaccia può avere carattere anche con gli strumenti più spartani.', 'A programming exercise that got out of hand in the best way. To me it proves an interface can have character even with the plainest of tools.']],
    meta: ['COOKING PYTHON · GABRIELE RUFFINI E FRANCESCO PISCOPO · 2025', 'COOKING PYTHON · GABRIELE RUFFINI AND FRANCESCO PISCOPO · 2025'],
  },
};
export default study;
