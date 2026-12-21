---
# ═══════════════════════════════════════════════════════════════════
# TEMPLATE PROGETTO, questo file è ESCLUSO dalla build (inizia con _).
# Per aggiungere un progetto:
#   1. Copia questo file in src/content/projects/nome-progetto.md
#      (il nome del file diventa l'URL: /projects/nome-progetto/)
#   2. Compila i campi qui sotto. Tile, pagina e pillola categoria
#      compaiono da soli: non devi toccare il layout.
# ═══════════════════════════════════════════════════════════════════

title_en: "Project title"
title_it: "Titolo del progetto"
year: 2026
role_en: "What you did"
role_it: "Cosa hai fatto"

# Categoria: genera la pillola filtro. id stabile (minuscolo, senza spazi);
# en/it sono le etichette mostrate. Categoria nuova = pillola nuova.
# Categorie esistenti: branding, graphic, uiux, xr, social
category: { id: "branding", en: "Branding", it: "Branding" }

tags: ["tag1", "tag2"]
order: 99          # posizione nella bento (1 = primo)

# Cover: finché non hai un'immagine, viene generata da gradiente + motivo.
# Motivi: sun, arch, rings, grid, diagonal, blocks, wave, star, columns, checker
cover: { from: "#f2c14e", to: "#e4572e", motif: "sun", ink: "#2a1503" }
# Immagine vera (metti il file in public/images/<progetto>/):
# coverImage: "/images/nome-progetto/cover.jpg"   # hero galleria
# coverTile: "/images/nome-progetto/cover-tile-v2.jpg" # card bento, 800x1000 (4/5), composta apposta

# Galleria della vista progetto. Ogni voce: immagine vera (src) oppure
# arte generata (from/to/motif/ink), più didascalia bilingue.
gallery:
  - { from: "#f2c14e", to: "#e4572e", motif: "sun", caption_en: "Caption", caption_it: "Didascalia" }
  # - { src: "/images/nome-progetto/01.jpg", caption_en: "Caption", caption_it: "Didascalia" }

# Link esterno opzionale (es. Behance)
# link: "https://www.behance.net/gallery/..."
linkLabel_en: "View on Behance"
linkLabel_it: "Vedi su Behance"

description_en: "Two or three sentences about the project: context, idea, result."
description_it: "Due o tre frasi sul progetto: contesto, idea, risultato."

# ── CASE STUDY (pagina progetto a tutto schermo) ─────────────────────
# Struttura riciclata 1:1 dal portfolio attuale: finestra retro, hero,
# cover, galleria, video opzionale, sezioni, quote, footer con tool.
# Testi in inglese, come nell'originale. accent = colori della categoria
# (uiux ciano/magenta, graphic verde brat, social rosa, xr azzurro/lavanda,
# branding rosa). Le icone item sono nomi di file in
# public/assets/icons/pixelart/ (senza .svg).
caseStudy:
  accent: { primary: "#ff2ea6", secondary: "#ffb3e0" }
  eyebrow: "BRANDING · VISUAL IDENTITY"
  tagline: "One strong line that sums up the project."
  # subtagline: "Optional italic line under the tagline."
  meta:
    - { label: "Year", value: "2026" }
    - { label: "Role", value: "Brand identity" }
  # demoUrl: "https://…"        # bottone "Try it out!" opzionale
  cover: "/images/nome-progetto/cover.jpg"
  gallery: ["/images/nome-progetto/01.jpg", "/images/nome-progetto/02.jpg"]
  # video: { id: "123456789", orientation: "portrait" }  # Vimeo, opzionale
  # rainbow: true               # titolo hero arcobaleno (progetti playful)
  sections:
    - heading: "The Idea"
      # kicker: etichetta piccola sopra l'heading (opzionale), utile per
      # case study lunghe in sequenza, es. "01 · The Name".
      kicker: "01 · The Idea"
      intro: "Short intro to the section."
      items:
        # icon è opzionale: senza, la card è solo titolo + testo.
        - { icon: "sparkles", title: "First point", text: "What it is and why it matters." }
        - { title: "Second point", text: "…" }
      paragraphs: ["Optional closing paragraph."]
      # media: immagini grandi dentro la sezione, con didascalia.
      # span full = tutta larghezza, half = due per riga.
      media:
        - { src: "/images/nome-progetto/dettaglio.jpg", alt: "…", caption: "Caption.", span: full }
      # swatches: palette renderizzata nativa (nome, hex, ruolo, testo).
      swatches:
        - { name: "Carta", hex: "#E1E1E0", rgb: "225 225 224", role: "Background · 60%", text: "…", ink: "#141313" }
    - heading: "Numbers"
      stats:
        - { value: "20", label: "Standard Answers" }
  quote:
    text: "“A line worth remembering.”"
    attribution: "Project name, 2026"
    # coda: "Optional italic note under the quote."
  tools: ["Figma", "Illustrator"]

sample: false      # true solo per i progetti campione del prototipo
draft: false       # true = nascosto dal sito
---
