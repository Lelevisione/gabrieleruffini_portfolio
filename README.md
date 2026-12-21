# Portfolio — Gabriele Ruffini

Nuovo portfolio personale, sito statico [Astro](https://astro.build) pensato per
GitHub Pages (`lelevisione.github.io/gabrieleruffini_portfolio/`).

Layout: colonna sinistra editoriale fissa (nome, ruolo, about, social, toggle
EN/IT); a destra bento grid di progetti che scorre da sola lentamente, con barra
filtro in vetro smerigliato (glass matte) fluttuante sopra le tile. Click su una
tile → transizione pixel-glitch dal punto cliccato e pagina case study a
tutto schermo, riciclata 1:1 dal portfolio precedente (finestra retro,
hero, cover, galleria, sezioni, quote).
Ogni progetto ha un URL proprio: `/projects/<slug>/`.

## Avvio in locale

```bash
npm install
BASE_PATH=/ npm run dev     # http://localhost:4321/
```

Senza `BASE_PATH=/` il sito locale vive sotto
`http://localhost:4321/gabrieleruffini_portfolio/`, come su GitHub Pages.

Build di produzione:

```bash
npm run build               # genera dist/ con base /gabrieleruffini_portfolio/
npm run preview
```

## Aggiungere un progetto

Un progetto = **un file**. Non devi toccare layout, griglia o filtri.

1. Copia `src/content/projects/_template.md` in
   `src/content/projects/nome-progetto.md`
   (il nome del file diventa l'URL: `/projects/nome-progetto/`).
2. Compila il frontmatter: titoli e descrizioni **in inglese e italiano**
   (entrambe le lingue vivono nello stesso file), anno, ruolo, categoria,
   tag, ordine nella bento. Le tile sono tutte uguali (4/5): la card
   usa `coverTile`, un'immagine 800×1000 composta apposta per il progetto.
3. Immagini vere: mettile in `public/images/nome-progetto/` e referenziale
   con `coverImage: "/images/nome-progetto/cover.jpg"` e, in galleria,
   `src: "/images/nome-progetto/01.jpg"`. Senza immagini, cover e galleria
   vengono generate da gradiente + motivo (campo `cover` / voci `gallery`).
4. Compila il blocco `caseStudy:` nel frontmatter (vedi `_template.md`):
   eyebrow, tagline, meta, cover, galleria, sezioni con item/stats,
   quote e tool. La pagina progetto si genera identica per tutti.
   Per case study lunghe (es. trasposizione di una presentazione) le
   sezioni accettano anche `kicker`, `media` (immagini grandi con
   didascalia, `span: full|half`) e `swatches` (palette nativa);
   l'`icon` degli item è opzionale. Esempio completo:
   `src/content/projects/realta-giustificata.md`.
5. Fatto: tile nella bento, pagina progetto e — se la categoria è nuova —
   pillola filtro compaiono automaticamente.

### Case study

La pagina progetto è la stessa del portfolio precedente, struttura e
aspetto identici: finestra retro massimizzata su fondo scuro, title bar
`<slug>.casestudy`, hero centrata (eyebrow, titolo Cinzel Decorative con
glow RGB, tagline, meta), cover, striscia galleria, eventuale video
Vimeo, sezioni con heading Press Start 2P e card con icone pixelart,
quote e footer con tool tag. I testi sono in inglese come nell'originale;
in alternativa ogni testo case study può essere una coppia bilingue
`{ en: "...", it: "..." }` (con `bilingual: true`) e segue il toggle
EN/IT del sito, come Realtà Giustificata (italiano esatto dal PDF brand
identity, inglese traduzione fedele).
L'accento colore è per categoria e sta in `caseStudy.accent`. Le immagini
originali stanno in `public/assets/img/projects/`, le icone in
`public/assets/icons/pixelart/`.

### Categorie e pillole filtro

La categoria sta nel frontmatter:

```yaml
category: { id: "branding", en: "Branding", it: "Branding" }
```

Le pillole si generano dalle categorie presenti nei progetti (più "All/Tutti").
Usa lo stesso `id` per progetti della stessa categoria; un `id` nuovo crea una
pillola nuova con le etichette `en`/`it` che scrivi nel file.

## Da sostituire (segnaposto del prototipo)

- **Palette accento**: variabili `--accent` (viola), `--accent-2` (rosa neon)
  e `--accent-3` (ciano) in cima a `src/styles/global.css`, dalla palette
  vaporwave attuale; valori da rifinire col logo ufficiale.
- **Logo**: il marchio ✳ accanto a "lelevisione" e `public/favicon.svg`
  sono segnaposto in attesa del logo ufficiale.
- **Immagini progetto**: cover e gallerie sono per ora generate (gradiente +
  motivo SVG); ogni file progetto è già pronto per le immagini vere
  (`coverImage` / `gallery[].src`, file in `public/images/<progetto>/`).
- **Descrizioni**: bozze EN/IT basate sull'inventario, da rivedere con
  Gabriele (commento in testa a ogni file progetto). Alcuni anni e slug dei
  case study attuali mancano e non sono stati inventati.

## Note di comportamento

- **Auto-scroll**: colonne a velocità/direzione alternate, loop continuo;
  pausa su hover, focus da tastiera e tocco. Con
  `prefers-reduced-motion` niente movimento: la bento diventa scorrevole.
- **Filtro con pochi progetti**: se i progetti filtrati non riempiono una
  schermata, l'auto-scroll si ferma e la griglia diventa statica e centrata,
  senza tile duplicate.
- **Lingua**: default dalla lingua del browser (fallback EN), scelta del
  toggle ricordata in `localStorage`.
- **Mobile**: testata compatta in alto, bento sotto; la barra filtro diventa
  una dock glass in basso, scorrevole in orizzontale.
