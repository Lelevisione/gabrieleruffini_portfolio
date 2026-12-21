/** Libreria e-reader, portata dal portfolio precedente (contenuti identici). */
export interface Ebook {
  id: string; title: string; subtitle_en: string; subtitle_it: string;
  cover: string; pageCount: number; kind: 'xhtml' | 'image'; layout: 'single' | 'paired';
  pageWidth?: number; pageHeight?: number; pageSizes?: [number, number][];
  basePath: string; pagePattern: string;
}
export const EBOOKS: Ebook[] = [
  {
    id: 'cronache-del-segno', title: 'Cronache del Segno',
    subtitle_en: 'A small history of graphic design', subtitle_it: 'Una piccola storia del graphic design',
    cover: 'assets/graphic-design-ebook.png', pageCount: 40, kind: 'xhtml', layout: 'paired',
    pageWidth: 768, pageHeight: 1024,
    basePath: 'assets/ebook/cronache-del-segno/OEBPS', pagePattern: 'Ruffini_EPUB1-{n}.xhtml',
  },
  {
    id: 'la-casina-guide', title: "Wanderer's Guide",
    subtitle_en: 'La Casina B&B', subtitle_it: 'La Casina B&B',
    cover: 'assets/ebook/la-casina-guide/page-1.jpg', pageCount: 9, kind: 'image', layout: 'single',
    pageSizes: [[923, 1310], [1846, 1310], [1846, 1310], [1846, 1310], [1846, 1310],
      [1846, 1310], [1846, 1310], [1846, 1310], [923, 1310]],
    basePath: 'assets/ebook/la-casina-guide', pagePattern: 'page-{n}.jpg',
  },
];
