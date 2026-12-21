/* Curriculum per la pagina televideo (pillola Resume in testata).
   Fonti: resume.ts del portfolio attuale (adattato da LinkedIn) +
   aggiornamenti confermati da Gabriele (tirocinio/tesi XR al
   Sant'Anna da luglio 2026, magistrale in corso). Bilingue EN/IT.
   Aggiornare il CV = modificare questo file. */

export interface Bi { en: string; it: string }
export interface ResumeEntry {
  period: Bi;
  title: Bi;
  place: Bi;
  note?: Bi;
}

export const RESUME = {
  name: 'GABRIELE RUFFINI',
  role: { en: 'XR DEVELOPER & GRAPHIC DESIGNER', it: 'XR DEVELOPER & GRAPHIC DESIGNER' } as Bi,
  location: { en: 'Tuscany, Italy — between Carrara and Pisa', it: 'Toscana, Italia — tra Carrara e Pisa' } as Bi,
  email: 'gabrieleruffini@icloud.com',
  profile: {
    en: 'Graphic designer and XR developer with a background in art history and digital humanities. I design brand identities, interfaces and social content — and build immersive AR/VR experiences where images, archives and stories become places to step into.',
    it: 'Graphic designer e XR developer con formazione in storia dell’arte e informatica umanistica. Progetto identità visive, interfacce e contenuti social — e costruisco esperienze immersive AR/VR in cui immagini, archivi e storie diventano luoghi da attraversare.',
  } as Bi,
  experience: [
    {
      period: { en: '2026 · NOW', it: '2026 · OGGI' },
      title: { en: 'XR Developer & Designer — intern / thesis student', it: 'XR Developer & Designer — tirocinante / tesista' },
      place: { en: 'Scuola Superiore Sant’Anna, Pisa', it: 'Scuola Superiore Sant’Anna, Pisa' },
      note: { en: 'Designing and programming virtual environments for cultural heritage.', it: 'Progettazione e programmazione di ambienti virtuali per i beni culturali.' },
    },
    {
      period: { en: '2024 · NOW', it: '2024 · OGGI' },
      title: { en: 'Museum Host (part-time)', it: 'Operatore museale (part-time)' },
      place: { en: 'Carrara, Tuscany', it: 'Carrara, Toscana' },
      note: { en: 'Welcomes and assists visitors; supports the museum’s promotional content.', it: 'Accoglienza e assistenza ai visitatori; supporto ai contenuti promozionali del museo.' },
    },
    {
      period: { en: '2020 · NOW', it: '2020 · OGGI' },
      title: { en: 'Freelance Media Designer', it: 'Media Designer freelance' },
      place: { en: 'Independent — direct clients & Fiverr', it: 'Indipendente — clienti diretti e Fiverr' },
      note: { en: 'Visual design and digital content, full project lifecycle solo: from brief to final delivery.', it: 'Visual design e contenuti digitali, intero ciclo di progetto in autonomia: dal brief alla consegna.' },
    },
    {
      period: { en: '2022 · 2023', it: '2022 · 2023' },
      title: { en: 'Social Media Manager', it: 'Social Media Manager' },
      place: { en: 'STOPS.it, events & communication — Camaiore', it: 'STOPS.it, eventi e comunicazione — Camaiore' },
      note: { en: 'B2B/B2C channels, editorial calendar, visual content on brand.', it: 'Canali B2B/B2C, calendario editoriale, contenuti visivi on brand.' },
    },
    {
      period: { en: '2020', it: '2020' },
      title: { en: 'Graphic Design Intern', it: 'Tirocinio in graphic design' },
      place: { en: 'Votre, Contemporary Spaces — Carrara', it: 'Votre, Contemporary Spaces — Carrara' },
      note: { en: 'Promotional material, posters and brochures for contemporary art exhibitions.', it: 'Materiale promozionale, poster e brochure per mostre d’arte contemporanea.' },
    },
  ] as ResumeEntry[],
  education: [
    {
      period: { en: '2024 · NOW', it: '2024 · IN CORSO' },
      title: { en: 'Master’s in Digital Humanities', it: 'Laurea magistrale in Informatica Umanistica' },
      place: { en: 'University of Pisa — thesis in virtual environments', it: 'Università di Pisa — tesi in ambienti virtuali' },
    },
    {
      period: { en: '2024', it: '2024' },
      title: { en: 'Bachelor’s in Cultural Heritage Studies (Art History)', it: 'Laurea triennale in Scienze dei Beni Culturali (Storia dell’Arte)' },
      place: { en: 'University of Pisa', it: 'Università di Pisa' },
      note: { en: 'Thesis on the history of graphic design and the social role of the commercial arts.', it: 'Tesi sulla storia del graphic design e il ruolo sociale delle arti commerciali.' },
    },
  ] as ResumeEntry[],
  skills: [
    'Figma', 'Adobe Creative Cloud', 'InDesign', 'Blender', 'Unity',
    'HTML/CSS', 'React', 'Web Design', 'WordPress',
    'Social Media Strategy', 'Content Strategy', 'GIS',
  ],
  languages: [
    { name: { en: 'Italian', it: 'Italiano' }, level: { en: 'Native', it: 'Madrelingua' } },
    { name: { en: 'English', it: 'Inglese' }, level: { en: 'Fluent', it: 'Fluente' } },
  ],
  highlights: [
    {
      en: 'Speaker at WordCamp Pisa 2026 — open-source branding talk and WP Meetup Graphics Kit (CC BY 4.0).',
      it: 'Speaker a WordCamp Pisa 2026 — talk sul branding open source e WP Meetup Graphics Kit (CC BY 4.0).',
    },
    {
      en: 'Creator and editor of Realtà Giustificata, a weekly newsletter on graphic, XR and game design.',
      it: 'Ideatore e curatore di Realtà Giustificata, newsletter settimanale su graphic, XR e game design.',
    },
    {
      en: 'Graphic designer for the WordPress Pisa Meetup community; Servizio Civile volunteer (2021–2022).',
      it: 'Graphic designer per la community WordPress Pisa Meetup; volontario del Servizio Civile (2021–2022).',
    },
  ] as Bi[],
  certifications: [
    { en: 'Claude Code in Action — Anthropic, 2026', it: 'Claude Code in Action — Anthropic, 2026' },
    { en: 'Web Communication and Digital Marketing — Univ. Milano-Bicocca, 2022', it: 'Comunicazione web e digital marketing — Univ. Milano-Bicocca, 2022' },
  ] as Bi[],
};
