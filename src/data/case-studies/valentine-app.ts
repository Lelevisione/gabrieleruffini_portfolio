import type { ModularStudy } from './types';

const study: ModularStudy = {
  running: 'VALENTINE APP',
  meta: [['WEBAPP', 'WEB APP'], ['SAN VALENTINO 2026', 'VALENTINE’S DAY 2026'], ['160K+ VIEW SU TIKTOK', '160K+ TIKTOK VIEWS']],
  lead: ['“Vuoi essere il mio valentino?” Prova a rispondere di no.', '“Will you be my Valentine?” Go on, try saying no.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Chiederlo con un link', 'Asking with a link'],
      p: [
        ['Una webapp minuscola per chiedere a qualcuno di essere il tuo San Valentino. Scrivi un nome, scegli un animale e mandi il link. Dall’altra parte si apre una domanda con due bottoni.', 'A tiny web app for asking someone to be your Valentine. You type a name, pick an animal and send the link. On the other side a question opens, with two buttons.'],
        ['Uno dei due funziona meglio dell’altro.', 'One of the two works better than the other.'],
      ],
      side: { src: 'question.jpg', alt: 'The question screen with a dog and two buttons', cap: ['QUELLO CHE RICEVI', 'WHAT YOU RECEIVE'] },
    },
    {
      k: ['COME FUNZIONA', 'HOW IT WORKS'],
      t: ['Tre passi e un po’ di coraggio', 'Three steps and a little courage'],
      p: [
        ['Il modulo sta tutto in una schermata: il nome, un messaggio facoltativo che appare dopo il sì e cinque animali tra cui scegliere, cioè cane, panda, volpe, coniglio e gatto.', 'The form fits on one screen: the name, an optional message that shows up after the yes and five animals to choose from: dog, panda, fox, rabbit and cat.'],
        ['Nessuna registrazione e niente da scaricare. A San Valentino si ha già abbastanza ansia.', 'No sign-up and nothing to download. Valentine’s Day is stressful enough.'],
      ],
      side: { src: 'form.jpg', alt: 'Form for creating the request', cap: ['IL MODULO', 'THE FORM'] },
      flip: true,
      blocks: [{ cols: 3, cream: true, cards: [
        { t: ['Scrivi', 'Write'], p: ['Il nome della persona e, se vuoi, due parole per dopo.', 'Their name and, if you like, a few words for later.'] },
        { t: ['Scegli', 'Choose'], p: ['L’animale che farà la domanda al posto tuo.', 'The animal that will ask the question for you.'] },
        { t: ['Manda', 'Send'], p: ['Il link è unico e si condivide dove vi scrivete di solito.', 'The link is unique and goes wherever you two usually talk.'] },
      ] }],
    },
    {
      k: ['IL BOTTONE NO', 'THE NO BUTTON'],
      t: ['Se ci riesci', 'If you can'],
      note: ['Sotto i bottoni c’è scritto “Prova a cliccare il pulsante No... se ci riesci!”. È lo scherzo che ha fatto passare il progetto di telefono in telefono.', 'Under the buttons it says “Try clicking the No button... if you can!”. It is the joke that made the project travel from phone to phone.'],
      blocks: [{ cols: 1, figs: [{ src: 'question.jpg', alt: 'Question screen with the Yes and No buttons' }] }],
    },
    {
      k: ['LA CONDIVISIONE', 'SHARING'],
      t: ['Il resto l’ha fatto TikTok', 'TikTok did the rest'],
      p: [
        ['È nato come esperimento, senza un piano di lancio. Ogni richiesta mandata era già un invito a farne un’altra, e su TikTok ha superato le 160.000 visualizzazioni.', 'It started as an experiment, with no launch plan. Every request sent was already an invitation to make another one, and it passed 160,000 views on TikTok.'],
      ],
      side: { src: 'share.jpg', alt: 'Share window with the generated link', cap: ['UN LINK, OVUNQUE', 'ONE LINK, ANYWHERE'] },
      blocks: [{ stats: [
        { v: '160K+', l: ['visualizzazioni su TikTok', 'views on TikTok'] },
        { v: '5', l: ['animali tra cui scegliere', 'animals to choose from'] },
        { v: '1', l: ['link da mandare', 'link to send'] },
        { v: '0', l: ['registrazioni', 'sign-ups'] },
      ] }],
    },
  ],
  closing: {
    src: 'form.jpg', alt: 'The Valentine form',
    t: ['Ha detto sì', 'They said yes'],
    p: [['Mi ha insegnato quanto può fare un’idea piccola, se si capisce in due secondi e fa venire voglia di girarla a qualcuno. L’app è ancora online: il bottone è in cima alla pagina.', 'It taught me how far a small idea can go when you get it in two seconds and want to pass it on. The app is still online: the button is at the top of the page.']],
    meta: ['VALENTINE APP · SAN VALENTINO 2026', 'VALENTINE APP · VALENTINE’S DAY 2026'],
  },
};
export default study;
