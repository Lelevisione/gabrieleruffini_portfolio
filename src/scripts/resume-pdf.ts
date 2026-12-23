/* Curriculum LELEVIDEO come PDF con TESTO VERO (selezionabile,
   ATS friendly), impaginato come la pagina televideo: fondo nero,
   testata P.100, blocchi colorati, sezioni teletext, fastext.
   Una colonna sola e ordine di lettura lineare per i parser ATS.
   Dati: src/data/resume.ts (stessi della modale). */
import { RESUME, type Bi } from '../data/resume';

type Lang = 'en' | 'it';
type RGB = [number, number, number];

const BLACK: RGB = [0, 0, 0];
const WHITE: RGB = [255, 255, 255];
const YELLOW: RGB = [255, 255, 0];
const CYAN: RGB = [0, 255, 255];
const GREEN: RGB = [0, 255, 0];
const MAGENTA: RGB = [255, 0, 255];
const BLUE: RGB = [0, 0, 255];
const RED: RGB = [255, 0, 0];
const DIM: RGB = [170, 170, 170];
const BODY: RGB = [238, 238, 238];

const LINKS = [
  { label: 'EMAIL', url: `mailto:${RESUME.email}`, bg: RED, fg: WHITE },
  { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/gabrieleruffini', bg: [0, 170, 0] as RGB, fg: WHITE },
  { label: 'BEHANCE', url: 'https://www.behance.net/gabrieleruffini', bg: YELLOW, fg: BLACK },
  { label: 'GITHUB', url: 'https://github.com/lelevisione', bg: [0, 204, 204] as RGB, fg: BLACK },
];

const LABELS: Record<Lang, Record<string, string>> = {
  en: {
    experience: 'EXPERIENCE', education: 'EDUCATION', skills: 'SKILLS',
    languages: 'LANGUAGES', highlights: 'HIGHLIGHTS',
    certifications: 'CERTIFICATIONS', end: '*** END OF PAGE 100 ***',
  },
  it: {
    experience: 'ESPERIENZA', education: 'FORMAZIONE', skills: 'SKILLS',
    languages: 'LINGUE', highlights: 'IN EVIDENZA',
    certifications: 'CERTIFICAZIONI', end: '*** FINE PAGINA 100 ***',
  },
};

export function buildResumePdf(jsPDF: any, lang: Lang, photoDataUrl?: string | null, now = new Date()) {
  const R = RESUME;
  const t = (b: Bi) => b[lang];
  const L = LABELS[lang];
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const W = 210;
  const H = 297;
  const M = 14; /* margine */
  const CW = W - M * 2; /* larghezza colonna */
  let y = 0;

  pdf.setProperties({
    title: `Gabriele Ruffini - CV (${lang.toUpperCase()})`,
    author: 'Gabriele Ruffini',
    subject: 'XR Developer & Graphic Designer',
    keywords: 'graphic design, XR, AR, VR, branding, UI, UX, Unity, Blender, Figma',
  });

  const bg = () => { pdf.setFillColor(...BLACK); pdf.rect(0, 0, W, H, 'F'); };
  bg();

  const font = (size: number, style: 'normal' | 'bold' = 'normal', color: RGB = WHITE) => {
    pdf.setFont('courier', style);
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
  };
  /* Testo a capo nella colonna; ritorna la nuova y. */
  const wrap = (text: string, x: number, width: number, size: number,
    style: 'normal' | 'bold', color: RGB, leading = 3.68) => {
    font(size, style, color);
    const lines: string[] = pdf.splitTextToSize(text, width);
    for (const line of lines) { y += leading; pdf.text(line, x, y); }
    return lines.length;
  };
  const mosaic = (yy: number) => {
    const cols: RGB[] = [RED, YELLOW, GREEN, CYAN, BLUE, MAGENTA];
    const seg = 7;
    for (let x = M, i = 0; x < M + CW; x += seg, i++) {
      pdf.setFillColor(...cols[i % cols.length]);
      pdf.rect(x, yy, Math.min(seg, M + CW - x), 3.6, 'F');
    }
  };
  const section = (label: string, bgColor: RGB, fg: RGB = BLACK) => {
    /* Respiro uniforme: 2,4mm sopra l'etichetta, ~2,6mm sotto. */
    y += 6.0;
    font(11, 'bold', fg);
    const w = pdf.getTextWidth(label) + 6;
    pdf.setFillColor(...bgColor);
    pdf.rect(M, y - 4.1, w, 5.6, 'F');
    pdf.text(label, M + 3, y);
    y += 2.5;
  };
  const entry = (period: string, title: string, place: string, note?: string) => {
    y += 0.4;
    const px = M;
    /* Colonna periodo larga anche per "2024 · IN CORSO" in italiano. */
    const tx = M + 33;
    const tw = CW - 33;
    font(9.5, 'bold', YELLOW);
    pdf.text(period, px, y + 3.68);
    wrap(title, tx, tw, 9.5, 'bold', WHITE);
    wrap(place, tx, tw, 9.5, 'normal', CYAN);
    if (note) wrap(note, tx, tw, 9.5, 'normal', BODY);
  };
  const bullet = (text: string, color: RGB) => {
    y += 0.3;
    font(9.5, 'bold', color);
    pdf.text('>', M, y + 3.68);
    wrap(text, M + 6, CW - 6, 9.5, 'normal', BODY);
  };

  /* Testata: P.100 · LELEVIDEO · data/ora del download */
  const p = (n: number) => String(n).padStart(2, '0');
  const stamp = `${p(now.getDate())}/${p(now.getMonth() + 1)}/${now.getFullYear()} ${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`;
  y = 13;
  font(11, 'bold', YELLOW);
  pdf.text('P.100', M, y);
  font(11, 'bold', WHITE);
  pdf.text('L E L E V I D E O', M + 22, y);
  font(10, 'bold', CYAN);
  pdf.text(stamp, W - M, y, { align: 'right' });
  mosaic(y + 3);

  /* Hero: nome, ruolo, contatti; foto a destra se disponibile */
  const heroTop = y + 12;
  y = heroTop;
  const textW = photoDataUrl ? CW - 42 : CW;
  font(23, 'bold', YELLOW);
  pdf.text(R.name, M, y + 6);
  y += 9.8;
  wrap(t(R.role), M, textW, 11, 'bold', CYAN, 4.25);
  y += 0.9;
  wrap(t(R.location), M, textW, 9.5, 'normal', CYAN);
  font(9.5, 'normal', YELLOW);
  y += 3.68;
  pdf.textWithLink(R.email, M, y, { url: `mailto:${R.email}` });
  font(9.5, 'normal', DIM);
  pdf.text(' · lelevisione', M + pdf.getTextWidth(R.email), y);
  if (photoDataUrl) {
    const pw = 34;
    const ph = (pw * 332) / 392;
    const px = W - M - pw;
    pdf.setDrawColor(...YELLOW);
    pdf.setLineWidth(1.1);
    pdf.rect(px + 2.2, heroTop + 2.2, pw, ph, 'S');
    pdf.addImage(photoDataUrl, 'JPEG', px, heroTop, pw, ph);
    pdf.setDrawColor(...CYAN);
    pdf.rect(px, heroTop, pw, ph, 'S');
    /* Profilo sotto la cornice sfalsata della foto, senza sfiorarla. */
    y = Math.max(y, heroTop + ph + 0.4);
  }
  y += 2.2;
  wrap(t(R.profile), M, CW, 9.5, 'normal', BODY, 3.8);

  section(L.experience, YELLOW);
  for (const e of R.experience) entry(t(e.period), t(e.title), t(e.place), e.note ? t(e.note) : undefined);

  section(L.education, CYAN);
  for (const e of R.education) entry(t(e.period), t(e.title), t(e.place), e.note ? t(e.note) : undefined);

  section(L.skills, GREEN);
  /* Chip blu come nella modale, testo vero in ordine di lettura */
  font(9, 'bold', WHITE);
  let sx = M;
  /* Prima riga chip sotto l'etichetta, senza sovrapposizione. */
  y += 4.1;
  for (const s of R.skills) {
    const w = pdf.getTextWidth(s) + 5;
    if (sx + w > M + CW) { sx = M; y += 6.2; }
    pdf.setFillColor(...BLUE);
    pdf.rect(sx, y - 3.6, w, 5.2, 'F');
    font(9, 'bold', WHITE);
    pdf.text(s, sx + 2.5, y);
    sx += w + 2.4;
  }
  y += 1.6;

  section(L.languages, MAGENTA, WHITE);
  for (const l of R.languages) {
    y += 0.7;
    wrap(`${t(l.name)} ........ ${t(l.level)}`, M, CW, 9.5, 'normal', BODY);
  }

  section(L.highlights, YELLOW);
  for (const h of R.highlights) bullet(t(h), CYAN);

  section(L.certifications, CYAN);
  for (const c of R.certifications) bullet(t(c), MAGENTA);

  /* Link in chiaro (ATS) + fastext cliccabile */
  y += 4.0;
  font(8.5, 'normal', DIM);
  const linksLine = 'linkedin.com/in/gabrieleruffini · behance.net/gabrieleruffini · github.com/lelevisione';
  pdf.text(linksLine, W / 2, y, { align: 'center' });
  mosaic(y + 2.8);
  y += 9.4;
  font(10, 'bold', YELLOW);
  pdf.text(L.end, W / 2, y, { align: 'center' });
  y += 2.4;
  const fxW = CW / LINKS.length;
  LINKS.forEach((f, i) => {
    const x = M + i * fxW;
    pdf.setFillColor(...f.bg);
    pdf.rect(x, y, fxW, 7.5, 'F');
    font(10, 'bold', f.fg);
    pdf.text(f.label, x + fxW / 2, y + 5, { align: 'center' });
    pdf.link(x, y, fxW, 7.5, { url: f.url });
  });

  return pdf;
}
