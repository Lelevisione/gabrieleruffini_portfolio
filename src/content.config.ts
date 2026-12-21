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
    sample: z.boolean().default(false), // true = contenuto campione da sostituire
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
