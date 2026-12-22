// Testo bilingue: [italiano, inglese].
export type T = [string, string];
export interface Fig { src: string; alt: string; cap?: T }
export interface Card { t: T; p: T; tag?: string }
export interface Block {
  figs?: Fig[];
  ratio?: string; // es. "3 / 4": ritaglia tutte le figure allo stesso formato
  fit?: 'cover' | 'contain';
  cards?: Card[];
  cream?: boolean;
  cols?: number;
  stats?: { v: string; l: T }[];
  palette?: { hex: string; ink: string; name: T }[];
  video?: { src: string; poster: string; w: number; h: number; label: string };
  audio?: { src: string; who: string; by: string; q: T }[]; // battute doppiate, file in public/audio/<slug>/
  p?: T;
}
export interface Page {
  k: T; // etichetta
  t: T; // titolo
  p?: T[]; // paragrafi
  note?: T; // testo a destra del titolo, alternativo a p
  side?: Fig; // figura accanto al testo
  flip?: boolean; // figura a sinistra
  narrow?: boolean; // figura più stretta (locandine, telefoni)
  blocks?: Block[];
}
export interface ModularStudy {
  running: string;
  meta: [T, T, T];
  lead: T;
  pages: Page[];
  closing: { src: string; alt: string; t: T; p: T[]; meta: T };
}
