import type { ModularStudy } from './types';

const study: ModularStudy = {
  running: 'SEI VERSILIA',
  meta: [['SOCIAL E CONTENUTI', 'SOCIAL AND CONTENT'], ['ASSOCIAZIONE CULTURALE', 'CULTURAL ASSOCIATION'], ['2022', '2022']],
  lead: ['Montagna, mare, collina o lago? In Versilia puoi rispondere “sì”.', 'Mountains, sea, hills or lake? In Versilia you can just answer “yes”.'],
  pages: [
    {
      k: ['IL PROGETTO', 'THE PROJECT'],
      t: ['Raccontare un posto a chi ci vive', 'Telling a place to the people in it'],
      p: [
        ['SEI Versilia è un’associazione culturale che promuove eventi e itinerari del territorio, con un portale web e una rivista. Io mi occupavo di strategia dei contenuti e canali social.', 'SEI Versilia is a cultural association that promotes local events and itineraries, with a web portal and a magazine. I looked after content strategy and social channels.'],
        ['Il lavoro stava metà alla scrivania e metà in giro, a fotografare quello che poi finiva nel feed.', 'Half the work happened at a desk and half outdoors, photographing what would end up in the feed.'],
      ],
      side: { src: 'magazine.jpg', alt: 'SEI Versilia magazine on a mossy log', cap: ['LA RIVISTA', 'THE MAGAZINE'] },
    },
    {
      k: ['IL FEED', 'THE FEED'],
      t: ['Una foto, una storia', 'One photo, one story'],
      p: [
        ['All’inizio il profilo seguiva una griglia rigida, bella da vedere e scomoda da riempire. Siamo passati a post singoli, ognuno con la sua immagine e il suo racconto.', 'At first the profile followed a rigid grid, nice to look at and awkward to fill. We moved to single posts, each with its own picture and its own story.'],
        ['Così un contenuto poteva uscire quando era pronto, senza aspettare che la griglia tornasse in ordine.', 'That way a post could go out when it was ready, without waiting for the grid to line up again.'],
      ],
      side: { src: 'instagram.jpg', alt: 'Two phones showing the SEI Versilia Instagram feed', cap: ['IL PROFILO INSTAGRAM', 'THE INSTAGRAM PROFILE'] },
      narrow: true, flip: true,
    },
    {
      k: ['LE SCELTE', 'THE CHOICES'],
      t: ['Prima il video, e in fretta', 'Video first, and fast'],
      note: ['Gli eventi locali sono tanti e durano poco. La sfida era starci dietro senza abbassare la qualità.', 'Local events are many and short-lived. The challenge was keeping up without letting quality slip.'],
      blocks: [{ cols: 3, cards: [
        { t: ['Un canale TikTok', 'A TikTok channel'], p: ['Aperto da zero, per parlare a chi il portale non lo avrebbe mai cercato.', 'Opened from scratch, to reach people who would never have looked for the portal.'] },
        { t: ['Reel e caroselli', 'Reels and carousels'], p: ['Video brevi per far venire voglia, caroselli per dire dove, come e quando.', 'Short videos to spark interest, carousels to say where, how and when.'] },
        { t: ['Tempi stretti', 'Tight timing'], p: ['Un evento va raccontato finché è caldo, senza tagliare sulla cura.', 'An event has to be covered while it is still warm, without cutting corners.'] },
      ] }],
    },
    {
      k: ['FUORI DALLO SCHERMO', 'OFF SCREEN'],
      t: ['La rivista va in negozio', 'The magazine goes to the shops'],
      p: [['I post accompagnavano anche la distribuzione della rivista nei punti vendita: la trovavi sul telefono e poi sul bancone.', 'The posts also followed the magazine into local shops: you saw it on your phone and then on the counter.']],
      blocks: [{ cols: 1, figs: [{ src: 'instore.jpg', alt: 'Three Instagram posts showing the magazine in shops' }] }],
    },
    {
      k: ['I NUMERI', 'THE NUMBERS'],
      t: ['Il territorio va virale', 'A place goes viral'],
      note: ['La crescita è stata tutta organica. I contenuti brevi e curati hanno portato la Versilia anche nei feed della Gen Z.', 'The growth was entirely organic. Short, well-made content took Versilia into Gen Z feeds too.'],
      blocks: [{ stats: [
        { v: '+700%', l: ['copertura organica', 'organic reach'] },
        { v: '1M+', l: ['visualizzazioni video', 'video views'] },
        { v: '50K+', l: ['interazioni', 'engagements'] },
        { v: '2', l: ['canali, Instagram e TikTok', 'channels, Instagram and TikTok'] },
      ] }],
    },
  ],
  closing: {
    src: 'instagram.jpg', alt: 'SEI Versilia on Instagram',
    t: ['Saluti dalla Versilia', 'Greetings from Versilia'],
    p: [['Ho imparato che anche una comunicazione istituzionale può farsi guardare fino in fondo, se parte da un posto vero e da qualcuno che ci va davvero.', 'I learned that institutional communication can hold people’s attention too, when it starts from a real place and someone who actually goes there.']],
    meta: ['SEI VERSILIA · SOCIAL E CONTENUTI · 2022', 'SEI VERSILIA · SOCIAL AND CONTENT · 2022'],
  },
};
export default study;
