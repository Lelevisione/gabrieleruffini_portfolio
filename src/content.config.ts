import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Un progetto = un file .md in src/content/projects/
// I file che iniziano con "_" (es. _template.md) sono esclusi dalla build.
const art = z.object({
  from: z.string(),
  to: z.string(),
  motif: z
    .enum(['sun', 'arch', 'rings', 'grid', 'diagonal', 'blocks', 'wave', 'star', 'columns', 'checker'])
    .default('sun'),
  ink: z.string().default('#141210'),
});

// Testo case study: stringa singola (inglese, come le case study
// riciclate) oppure coppia bilingue completa { en, it } che segue il
// toggle EN/IT del sito (es. Realtà Giustificata, testi dal PDF).
const biText = z.union([z.string(), z.object({ en: z.string(), it: z.string() })]);

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    // Testi bilingui: entrambe le lingue vivono nello stesso file.
    title_en: z.string(),
    title_it: z.string(),
    year: z.number().optional(), // opzionale: non tutti gli anni sono noti
    role_en: z.string(),
    role_it: z.string(),
    // La categoria genera automaticamente la pillola filtro.
    // id = chiave stabile; en/it = etichette mostrate nelle pillole.
    category: z.object({
      id: z.string(),
      en: z.string(),
      it: z.string(),
    }),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
    // Dimensione della tile nella bento: s | m | l | xl (altezza crescente)
    size: z.enum(['s', 'm', 'l', 'xl']).default('m'),
    // Cover generata (gradiente + motivo) finché non c'è un'immagine vera.
    // Con coverImage (path in public/, es. "/images/progetto/cover.jpg")
    // viene usata l'immagine vera al posto della cover generata.
    cover: art,
    coverImage: z.string().optional(),
    // Crop dedicato alla tile bento (aspect verticale): se presente,
    // la tile lo usa al posto di coverImage; la hero galleria resta coverImage.
    coverTile: z.string().optional(),
    // Punto focale object-position per la tile (es. "50% 20%").
    coverPosition: z.string().optional(),
    gallery: z
      .array(
        z.object({
          src: z.string().optional(), // immagine vera in public/; se assente, arte generata
          from: z.string().default('#e8e0d0'),
          to: z.string().default('#d8cbb2'),
          motif: art.shape.motif,
          ink: z.string().default('#141210'),
          caption_en: z.string().default(''),
          caption_it: z.string().default(''),
        }),
      )
      .default([]),
    link: z.string().url().optional(),
    linkLabel_en: z.string().default('View project'),
    linkLabel_it: z.string().default('Vedi il progetto'),
    description_en: z.string(),
    description_it: z.string(),
    // Case study a tutto schermo, struttura riciclata 1:1 dal portfolio
    // attuale (finestra retro, hero, cover, galleria, video, sezioni, quote,
    // footer tool). Testi in inglese come nell'originale. Se assente, la
    // pagina usa descrizione e galleria qui sopra come fallback.
    caseStudy: z
      .object({
        accent: z.object({ primary: z.string(), secondary: z.string() }).optional(),
        title: z.string().optional(), // titolo hero (default: title_en)
        eyebrow: biText,
        tagline: biText,
        subtagline: biText.optional(),
        meta: z.array(z.object({ label: biText, value: biText })).default([]),
        demoUrl: z.string().url().optional(),
        // Etichetta bottone demo (default: Try it out! / Provala!).
        demoLabel: biText.optional(),
        cover: z.string(), // path in public/, es. "/assets/img/projects/x.jpg"
        gallery: z.array(z.string()).default([]),
        video: z
          .object({
            provider: z.literal('vimeo').default('vimeo'),
            id: z.string(),
            orientation: z.enum(['landscape', 'portrait']).optional(),
          })
          .optional(),
        rainbow: z.boolean().default(false),
        sections: z
          .array(
            z.object({
              heading: biText,
              // Etichetta piccola sopra l'heading (es. "01 · The Name"),
              // per le case study ristrutturate come trasposizione di un
              // documento editoriale pagina per pagina.
              kicker: biText.optional(),
              intro: biText.optional(),
              stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
              items: z
                .array(
                  z.object({
                    icon: z.string().optional(),
                    title: biText,
                    text: biText,
                  }),
                )
                .optional(),
              paragraphs: z.array(biText).optional(),
              // Immagini grandi dentro la sezione, con didascalia.
              // span full = tutta larghezza, half = due per riga.
              media: z
                .array(
                  z.object({
                    src: z.string(),
                    alt: z.string().default(''),
                    caption: biText.optional(),
                    span: z.enum(['full', 'half']).default('full'),
                  }),
                )
                .optional(),
              // Campioni colore (palette) renderizzati nativi.
              swatches: z
                .array(
                  z.object({
                    name: biText,
                    hex: z.string(),
                    rgb: z.string().optional(),
                    role: biText.optional(),
                    text: biText.optional(),
                    ink: z.string().default('#141313'),
                  }),
                )
                .optional(),
            }),
          )
          .default([]),
        quote: z
          .object({
            text: biText,
            attribution: biText,
            coda: biText.optional(),
          })
          .optional(),
        tools: z.array(biText).default([]),
        // true = testi bilingui completi: anche demo/back seguono il toggle.
        bilingual: z.boolean().default(false),
      })
      .optional(),
    sample: z.boolean().default(false), // true = contenuto campione da sostituire
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
