import type { ModularStudy } from './types';

// Fatti dalle esercitazioni 2 e 3 del corso di UI.
const study: ModularStudy = {
  running: 'DI COSA PARLA?',
  meta: [['WEBAPP, CONCEPT', 'WEB APP, CONCEPT'], ['RICERCA UX E UI', 'UX RESEARCH AND UI'], ['2024', '2024']],
  lead: ['La domanda che fai quando tutti parlano di una serie e tu non l’hai vista.', 'The question you ask when everyone is talking about a show you haven’t seen.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Il nome è già la ricerca', 'The name is already the search'],
      p: [
        ['Di cosa parla? raccoglie i film, le serie e i libri più discussi del momento e ti spiega in fretta di che si tratta. Poi, se ne hai voglia, puoi restare a parlarne.', 'Di cosa parla? (“What is it about?”) gathers the most talked-about films, series and books of the moment and tells you quickly what they are about. Then, if you feel like it, you can stay and discuss them.'],
        ['Il titolo è la frase che le persone scrivono su Google. Mi serviva per intercettare chi è solo curioso, e magari trasformare quella curiosità in una recensione.', 'The title is the sentence people type into Google. I used it to catch those who are just curious, and maybe turn that curiosity into a review.'],
      ],
      side: { src: 'laptop.jpg', alt: 'Laptop showing the Di cosa parla? homepage', cap: ['LA HOMEPAGE', 'THE HOMEPAGE'] },
    },
    {
      k: ['LE PERSONE', 'THE PEOPLE'],
      t: ['Luca, Cristina e Gianni', 'Luca, Cristina and Gianni'],
      note: ['Tre personas inventate per capire a chi stavo parlando. Vogliono tutte sapere di cosa parla, per motivi molto diversi.', 'Three made-up personas to understand who I was talking to. They all want to know what it is about, for very different reasons.'],
      blocks: [{ cols: 3, cream: true, cards: [
        { tag: '22', t: ['Luca, Ingegneria', 'Luca, Engineering'], p: ['Si sente escluso dai discorsi degli amici e non ha tempo di vedere tutto. Vuole sembrare informato in fretta.', 'He feels left out of his friends’ conversations and has no time to watch everything. He wants to look informed, fast.'] },
        { tag: '24', t: ['Cristina, DAMS', 'Cristina, Film Studies'], p: ['Ama il cinema e non sa con chi parlarne. Cerca un posto dove scrivere recensioni e farsi leggere.', 'She loves cinema and has nobody to talk to about it. She wants a place to write reviews and be read.'] },
        { tag: '35', t: ['Gianni, papà', 'Gianni, dad'], p: ['Ha poco tempo e dei figli curiosi. Vuole capire in un attimo se un contenuto va bene per loro.', 'He has little time and curious kids. He wants to know at a glance whether something is right for them.'] },
      ] }],
    },
    {
      k: ['LE AZIONI', 'THE TASKS'],
      t: ['Dalla lista alle schermate', 'From list to screens'],
      p: [['Ho elencato tredici cose che si devono poter fare, dal registrarsi al rispondere alla recensione di un altro. Poi ne ho ricavato un modello di task e ho collegato ogni passaggio al punto preciso del wireframe in cui succede.', 'I listed thirteen things people must be able to do, from signing up to replying to someone else’s review. Then I turned them into a task model and linked every step to the exact spot in the wireframe where it happens.']],
      blocks: [{ cols: 1, figs: [{ src: 'task-to-screen.jpg', alt: 'Task model connected by arrows to homepage wireframes', cap: ['OGNI FRECCIA È UN’AZIONE', 'EVERY ARROW IS AN ACTION'] }] }],
    },
    {
      k: ['DUE VISTE', 'TWO VIEWS'],
      t: ['Leggere o discutere', 'Read or discuss'],
      p: [
        ['Ogni scheda ha due facce. Quella editoriale è pulita: trama, genere, voto. Quella della community è più viva, con recensioni, commenti e gente che non è d’accordo.', 'Each page has two sides. The editorial one is tidy: plot, genre, rating. The community one is livelier, with reviews, comments and people who disagree.'],
        ['Si passa dall’una all’altra con un selettore, così chi ha trenta secondi non deve attraversare un dibattito.', 'A switch takes you from one to the other, so whoever has thirty seconds does not have to wade through a debate.'],
      ],
      side: { src: 'wireframe.jpg', alt: 'Wireframe of the content page with editorial and community switch', cap: ['EDITORIALE / COMMUNITY', 'EDITORIAL / COMMUNITY'] },
      flip: true,
    },
    {
      k: ['TRE SCHERMI', 'THREE SCREENS'],
      t: ['Quattro colonne, tre, una', 'Four columns, three, one'],
      note: ['Nella fase successiva ho portato il progetto su desktop, tablet e telefono, pensando a cosa cambia nel gesto oltre che nella larghezza.', 'In the next phase I took the project to desktop, tablet and phone, looking at how gestures change along with the width.'],
      blocks: [
        { cols: 1, figs: [{ src: 'responsive-home.jpg', alt: 'Homepage on three screen sizes with annotations', cap: ['HOMEPAGE', 'HOMEPAGE'] }] },
        { cols: 2, figs: [
          { src: 'responsive-form.jpg', alt: 'Sign-up form on three screen sizes', cap: ['IL FORM', 'THE FORM'] },
          { src: 'responsive-content.jpg', alt: 'Content page on three screen sizes', cap: ['LA SCHEDA', 'THE CONTENT PAGE'] },
        ] },
        { cols: 3, cards: [
          { t: ['Cerca a voce', 'Voice search'], p: ['Su telefono e tablet la barra di ricerca ha il microfono.', 'On phone and tablet the search bar has a microphone.'] },
          { t: ['Scatta la foto', 'Take the photo'], p: ['Per il profilo si può usare la fotocamera, oltre a caricare un file.', 'For your profile you can use the camera as well as upload a file.'] },
          { t: ['Trovami', 'Find me'], p: ['Da smartphone la posizione si compila con il GPS.', 'On a smartphone your location can be filled in by GPS.'] },
        ] },
      ],
    },
  ],
  closing: {
    src: 'laptop.jpg', alt: 'Laptop with the Di cosa parla? homepage',
    t: ['E quindi, di cosa parla?', 'So, what is it about?'],
    p: [['Di quanto è bello avere qualcosa da dire a cena. Qui sono partito dalle persone, e ai rettangoli ci sono arrivato dopo.', 'It is about how nice it is to have something to say at dinner. Here I started from people, and got to the rectangles later.']],
    meta: ['DI COSA PARLA? · CONCEPT UX/UI · 2024', 'DI COSA PARLA? · UX/UI CONCEPT · 2024'],
  },
};
export default study;
