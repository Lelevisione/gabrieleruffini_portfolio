/**
 * Tracce del music player — progetto Alinari.
 * Per aggiungere una traccia: metti il file audio in
 * public/assets/audio/ e aggiungi una riga qui sotto, es.:
 * { id: 'sala-di-posa', title: 'Sala di posa', artist: 'Gabriele Ruffini', src: 'assets/audio/sala-di-posa.mp3' }
 * (src è relativo alla base del sito, senza slash iniziale.)
 */
export interface Track { id: string; title: string; artist: string; src: string }
export const TRACKS: Track[] = [
  { id: 'village-dawn', title: 'Village Dawn', artist: 'Progetto Alinari', src: 'assets/audio/village-dawn.mp3' },
];
