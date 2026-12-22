import type { ModularStudy } from './types';

// Fatti dalla relazione d'esame, dal codice e dalla scena Unity; ruoli,
// Animal Crossing e uso delle voci confermati da Gabriele (22/12/2026).
// Le immagini sono inquadrature nuove renderizzate dalla scena originale.
const study: ModularStudy = {
  running: 'ON DISPLAY',
  meta: [['GIOCO EDUCATIVO IN 3D', '3D EDUCATIONAL GAME'], ['CON ELISA PUDDU', 'WITH ELISA PUDDU'], ['2026', '2026']],
  lead: ['Un museo vuoto, un bibliotecario esigente e una mercante che mescola volentieri il vero col falso. Il curatore sei tu.', 'An empty museum, a demanding librarian and a dealer who happily mixes the real with the fake. The curator is you.'],
  pages: [
    {
      k: ["L'IDEA", 'THE IDEA'],
      t: ['Il museo te lo devi guadagnare', 'You have to earn this museum'],
      p: [
        ['Nei musei di solito arrivi quando qualcuno ha già scelto tutto. Qui le sale sono spoglie, e per riempirle devi dimostrare di conoscere le opere.', 'You usually get to a museum when someone has already chosen everything. Here the rooms are bare, and to fill them you have to prove you know the works.'],
        ['On Display: A Curator’s Choice è un gioco in terza persona fatto in Unity 6 insieme a Elisa Puddu, per l’esame di Ambienti Virtuali della magistrale in Informatica Umanistica a Pisa. Progetto, codice e ambienti sono di entrambi.', 'On Display: A Curator’s Choice is a third-person game made in Unity 6 with Elisa Puddu, for the Virtual Environments exam of the Digital Humanities master’s degree in Pisa. Design, code and environments belong to both of us.'],
      ],
      side: { src: 'museum-back.jpg', alt: 'The player character looking at the museum room', cap: ['IL CURATORE AL LAVORO', 'THE CURATOR AT WORK'] },
      blocks: [{ stats: [
        { v: '3', l: ['minigiochi di storia dell’arte', 'art history mini-games'] },
        { v: '8', l: ['opere da riconoscere', 'works to authenticate'] },
        { v: '10', l: ['quadri da mettere in ordine', 'pictures to put in order'] },
        { v: '2', l: ['personaggi, doppiati da attori', 'characters, voiced by actors'] },
      ] }],
    },
    {
      k: ['COME SI GIOCA', 'HOW IT PLAYS'],
      t: ['Prima e dopo di te', 'Before and after you'],
      note: ['Ogni prova superata lascia qualcosa in sala: una statua, un paravento, un tappeto. Il premio è vedere il museo che cambia.', 'Every challenge you pass leaves something in the room: a statue, a screen, a rug. The reward is watching the museum change.'],
      blocks: [
        { cols: 2, ratio: '16 / 9', figs: [
          { src: 'room-empty.jpg', alt: 'The museum room, still empty', cap: ['LA SALA BIANCA ALL’INIZIO', 'THE WHITE ROOM AT THE START'] },
          { src: 'room-full.jpg', alt: 'The same room with all the works on display', cap: ['LA SALA BIANCA ALLA FINE', 'THE WHITE ROOM AT THE END'] },
          { src: 'west-empty.jpg', alt: 'The blue room before the works arrive', cap: ['LA SALA BLU ALL’INIZIO', 'THE BLUE ROOM AT THE START'] },
          { src: 'west-full.jpg', alt: 'The blue room with the David, the Mona Lisa and a bronze ding', cap: ['LA SALA BLU ALLA FINE', 'THE BLUE ROOM AT THE END'] },
        ] },
        { cols: 4, cards: [
          { t: ['Esplori', 'Explore'], p: ['Giri tra biblioteca e museo in cerca di qualcosa da fare.', 'You wander between library and museum looking for something to do.'] },
          { t: ['Impari', 'Learn'], p: ['Affronti un minigioco, con indizi e note da leggere.', 'You take on a mini-game, with clues and notes to read.'] },
          { t: ['Vinci', 'Win'], p: ['Sblocchi un’opera oppure un pezzo d’arredo.', 'You unlock a work of art or a piece of furniture.'] },
          { t: ['Guardi', 'Look'], p: ['Torni in sala e la trovi un po’ meno vuota.', 'You go back to the room and find it a little less empty.'] },
        ] },
      ],
    },
    {
      k: ['I PERSONAGGI', 'THE CHARACTERS'],
      t: ['Nereo, Louise e tu in mezzo', 'Nereo, Louise and you in between'],
      note: ['Lui custodisce libri e ostinazioni, e sogna un museo. Lei vende arte e adora mettere alla prova i clienti. Tu fai avanti e indietro.', 'He keeps books and stubborn ideas, and dreams of a museum. She sells art and loves testing her customers. You go back and forth.'],
      blocks: [
        { cols: 2, ratio: '4 / 3', figs: [
          { src: 'nereo.jpg', alt: 'Nereo in his library', cap: ['NEREO, IN BIBLIOTECA', 'NEREO, IN THE LIBRARY'] },
          { src: 'louise.jpg', alt: 'Louise in her shop', cap: ['LOUISE, NEL SUO NEGOZIO', 'LOUISE, IN HER SHOP'] },
        ] },
        { audio: [
          { src: 'nereo-benvenuto.mp3', who: 'Nereo', by: 'Tiziano Rovai', q: ['Benvenuto nella mia biblioteca. Io sono Nereo, custode di libri, memorie e di qualche artistica ostinazione di troppo.', 'Welcome to my library. I am Nereo, keeper of books, memories and one artistic obsession too many.'] },
          { src: 'louise-snob.mp3', who: 'Louise', by: 'Natalia Menconi', q: ['Senti, questo falso pensavo di venderlo a qualche snob che non capisce niente di arte.', 'Listen, I was planning to sell this fake to some snob who knows nothing about art.'] },
        ] },
      ],
    },
    {
      k: ['VERO O FALSO', 'REAL OR FAKE'],
      t: ['Due Gioconde, un berretto', 'Two Mona Lisas, one beret'],
      p: [
        ['Louise ti mette davanti due versioni della stessa opera. Le guardi da vicino, leggi l’indizio sul libro e scegli. Se sbagli ti prende in giro, se indovini la fa spedire al museo.', 'Louise puts two versions of the same work in front of you. You look closely, read the clue in the book and choose. Get it wrong and she mocks you, get it right and she ships it to the museum.'],
        ['L’idea viene da Animal Crossing: New Horizons, dove Volpolo prova a rifilarti quadri con un dettaglio fuori posto. Vengono da lì anche i modelli delle opere, che sono di Nintendo.', 'The idea comes from Animal Crossing: New Horizons, where Redd tries to sell you paintings with one detail out of place. The models of the works come from there too, and belong to Nintendo.'],
      ],
      blocks: [{ cols: 2, ratio: '16 / 9', figs: [
        { src: 'vf-monalisa.jpg', alt: 'Two versions of the Mona Lisa side by side', cap: ['LIVELLO 1, LA GIOCONDA', 'LEVEL 1, THE MONA LISA'] },
        { src: 'vf-david.jpg', alt: 'Two versions of Michelangelo’s David', cap: ['LIVELLO 2, IL DAVID', 'LEVEL 2, THE DAVID'] },
        { src: 'vf-screen.jpg', alt: 'Two versions of the Raijin folding screen', cap: ['LIVELLO 6, RAIJIN', 'LEVEL 6, RAIJIN'] },
        { src: 'vf-meninas.jpg', alt: 'Two versions of Las Meninas', cap: ['LIVELLO 8, LAS MENINAS', 'LEVEL 8, LAS MENINAS'] },
      ] }],
    },
    {
      k: ['IL COLPO DI SCENA', 'THE TWIST'],
      t: ['Hai scelto bene. È falsa lo stesso', 'You chose well. It’s still fake'],
      p: [
        ['Al terzo livello indovini la Nike di Samotracia, torni soddisfatto e in sala trovi la copia. Nereo non la prende benissimo.', 'On level three you pick the right Winged Victory, come back pleased with yourself and find the copy in the room. Nereo doesn’t take it very well.'],
        ['Per rimediare devi cercare in biblioteca il libro giusto, confrontare la foto con la statua esposta e tornare da Louise a dirle che cosa non va: le due Nike sono l’una lo specchio dell’altra. È il momento in cui il gioco ti chiede perché, oltre a quale.', 'To fix it you have to find the right book in the library, compare the picture with the statue on display and go back to tell Louise what is wrong: the two Victories are mirror images. It is the point where the game asks you why, as well as which.'],
      ],
      blocks: [
        { cols: 3, ratio: '4 / 3', figs: [
          { src: 'nike-room.jpg', alt: 'The fake Winged Victory in the museum', cap: ['LA NIKE CONSEGNATA', 'THE VICTORY THEY SENT'] },
          { src: 'nike-true.jpg', alt: 'The authentic Winged Victory in the museum', cap: ['QUELLA GIUSTA', 'THE RIGHT ONE'] },
          { src: 'nike-book.jpg', alt: 'Open book about the Winged Victory of Samothrace', cap: ['IL LIBRO CON LA RISPOSTA', 'THE BOOK WITH THE ANSWER'] },
        ] },
        { audio: [
          { src: 'nereo-nike-falsa.mp3', who: 'Nereo', by: 'Tiziano Rovai', q: ['Vedo che fai ritorno con un falso. Non so se la colpa sia stata tua.', 'I see you have come back with a fake. I don’t know whether it was your fault.'] },
          { src: 'louise-oriente.mp3', who: 'Louise', by: 'Natalia Menconi', q: ['Anche il falso ha il suo fascino, ma tu vedi di scegliere il vero, o Nereo chi lo sente?', 'Fakes have their charm too, but do pick the real one, or I’ll never hear the end of it from Nereo.'] },
        ] },
      ],
    },
    {
      k: ["GEOGRAFIA DELL'ARTE", 'ART GEOGRAPHY'],
      t: ['Dove lo metto, questo re?', 'Where do I put this king?'],
      note: ['Dal mappamondo della biblioteca si apre una cartina. Ti viene chiesta un’opera, tu pianti una puntina, e c’è un po’ di tolleranza per chi in geografia andava così così.', 'The globe in the library opens a map. You are asked for a work, you stick a pin, and there is some tolerance for those who were so-so at geography.'],
      blocks: [
        { cols: 1, figs: [{ src: 'map.jpg', alt: 'World map in a golden frame, with a pin on Hawaii and the card about Kamehameha I' }] },
        { p: ['Le Hawaii hanno un riquadro tutto loro: la statua di re Kamehameha I doveva pur avere un posto dove stare. Quando la puntina è giusta compare una scheda sull’opera e Nereo la racconta a voce.', 'Hawaii gets its own inset: the statue of King Kamehameha I had to go somewhere. When the pin is right a card about the work appears and Nereo tells you its story.'] },
      ],
    },
    {
      k: ['LINEA DEL TEMPO', 'TIMELINE'],
      t: ['Da San Clemente a Banksy', 'From San Clemente to Banksy'],
      note: ['Dieci opere, dieci secoli, tre cuori. Peschi una carta, la trascini nello slot giusto e speri di ricordarti Fragonard.', 'Ten works, ten centuries, three hearts. You draw a card, drag it to the right slot and hope you remember Fragonard.'],
      blocks: [
        { cols: 1, figs: [{ src: 'timeline.jpg', alt: 'Timeline mini-game: cards sorted by century, three hearts and a gallery in the background' }] },
        { p: ['Le carte sono dati separati dal codice: titolo, autore, anno e immagine. Per aggiungere un quadro basta compilare una scheda in Unity, senza toccare uno script.', 'The cards are data, separate from the code: title, artist, year and picture. To add a painting you fill in a form in Unity, without touching a script.'] },
      ],
    },
    {
      k: ['GLI AMBIENTI', 'THE SPACES'],
      t: ['A ogni stanza il suo colore', 'A colour for every room'],
      p: [['Pavimenti e pareti nascono da forme semplici, il resto è un lavoro di allestimento con arredi presi da Sketchfab, dallo Unity Asset Store e da Blender. Blu e legno da Nereo, rosso da Louise, pareti chiare nella galleria: capisci dove sei prima ancora di guardarti intorno.', 'Floors and walls start from simple shapes, the rest is set dressing with furniture from Sketchfab, the Unity Asset Store and Blender. Blue and wood for Nereo, red for Louise, pale walls in the gallery: you know where you are before you even look around.']],
      blocks: [{ cols: 2, ratio: '16 / 9', figs: [
        { src: 'library.jpg', alt: 'The library with shelves, desk and carpet', cap: ['LA BIBLIOTECA', 'THE LIBRARY'] },
        { src: 'shop.jpg', alt: 'Louise’s shop', cap: ['IL NEGOZIO DI LOUISE', 'LOUISE’S SHOP'] },
      ] }],
    },
    {
      k: ['REGIA E SUONO', 'DIRECTION AND SOUND'],
      t: ['Quando parlano, li guardi in faccia', 'When they talk, you look at them'],
      note: ['In giro per le sale la camera ti segue alle spalle. Appena comincia un dialogo passa all’inquadratura di chi parla.', 'Around the rooms the camera follows behind you. As soon as a dialogue starts it switches to a shot of whoever is speaking.'],
      blocks: [{ cols: 3, cards: [
        { t: ['I passi', 'Footsteps'], p: ['Partono dall’animazione e cambiano ogni volta di tono, così la camminata non suona come un disco rotto.', 'They fire from the animation and shift pitch every time, so walking doesn’t sound like a broken record.'] },
        { t: ['La musica', 'Music'], p: ['Sopravvive al cambio di scena e sfuma da un brano all’altro, dal menu al museo.', 'It survives scene changes and fades from one track to the next, from the menu to the museum.'] },
        { t: ['Le reazioni', 'Reactions'], p: ['Louise ha più battute per la vittoria e per l’errore, scelte a caso. Sbagliare tre volte è quasi divertente.', 'Louise has several lines for winning and for failing, picked at random. Getting it wrong three times is almost fun.'] },
      ] }],
    },
    {
      k: ['SOTTO IL COFANO', 'UNDER THE HOOD'],
      t: ['Spegni la luce quando esci', 'Turn off the light when you leave'],
      note: ['Il museo e il negozio di Louise non servono mai insieme. Quando attraversi una soglia, la stanza nuova si accende e quella vecchia si spegne.', 'The museum and Louise’s shop are never needed together. When you cross a threshold the new room switches on and the old one switches off.'],
      blocks: [{ cols: 3, cards: [
        { t: ['Livelli in fila', 'Levels in a row'], p: ['Ogni coppia di opere è un gruppo a sé. Uno script tiene il conto e mostra solo quello giusto.', 'Each pair of works is its own group. One script keeps count and shows only the right one.'] },
        { t: ['Premi [E]', 'Press [E]'], p: ['Il suggerimento appare solo quando sei abbastanza vicino. Per il resto lo schermo è libero.', 'The prompt appears only when you are close enough. Otherwise the screen stays clear.'] },
        { t: ['Memoria lunga', 'Long memory'], p: ['I progressi si salvano da soli. Riapri il gioco e le opere conquistate sono ancora lì.', 'Progress saves itself. Reopen the game and the works you won are still there.'] },
      ] }],
    },
    {
      k: ['I GUAI', 'THE TROUBLE'],
      t: ['La camera attraversa i muri', 'The camera goes through walls'],
      p: [['Quattro problemi, e come li abbiamo chiusi.', 'Four problems, and how we closed them.']],
      blocks: [{ cols: 2, cream: true, cards: [
        { t: ['Il teletrasporto che non parte', 'The teleport that won’t'], p: ['Spostavi il personaggio e lui tornava dov’era: vinceva la fisica del Character Controller. Ora si spegne per un fotogramma, si sposta e si riaccende.', 'You moved the character and he went back: the Character Controller’s physics always won. Now it switches off for one frame, moves and switches back on.'] },
        { t: ['La camera impazzita', 'The camera gone mad'], p: ['Dopo un salto la camera inseguiva il giocatore passando attraverso i muri. Una dissolvenza a nero copre il viaggio e nessuno se ne accorge.', 'After a jump the camera chased the player straight through the walls. A fade to black hides the trip and nobody notices.'] },
        { t: ['Gli scalini invisibili', 'The invisible steps'], p: ['Il personaggio camminava a scatti. Erano collisioni nascoste nei modelli importati: le abbiamo tolte e sostituite con scatole semplici.', 'The character kept stuttering as he walked. The cause was collisions hidden in imported models: we removed them and used simple boxes instead.'] },
        { t: ['La musica tagliata', 'The music that cut off'], p: ['A ogni cambio di scena il brano ripartiva di colpo. Adesso il gestore della musica resta vivo tra una scena e l’altra e fa sfumare.', 'At every scene change the track cut out. Now the music manager stays alive between scenes and handles the fade.'] },
      ] }],
    },
  ],
  closing: {
    src: 'hall.jpg', alt: 'The museum with all its works on display',
    t: ['La mostra è aperta', 'The exhibition is open'],
    p: [
      ['Un progetto di Elisa Puddu e Gabriele Ruffini, con la supervisione di Marcello Carrozzino. Voci di Tiziano Rovai (Nereo) e Natalia Menconi (Louise).', 'A project by Elisa Puddu and Gabriele Ruffini, supervised by Marcello Carrozzino. Voices by Tiziano Rovai (Nereo) and Natalia Menconi (Louise).'],
      ['Modelli delle opere da Animal Crossing: New Horizons, © Nintendo. Progetto universitario.', 'Models of the works from Animal Crossing: New Horizons, © Nintendo. University project.'],
    ],
    meta: ['ON DISPLAY: A CURATOR’S CHOICE · 2026', 'ON DISPLAY: A CURATOR’S CHOICE · 2026'],
  },
};
export default study;
