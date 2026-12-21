---
# ═══════════════════════════════════════════════════════════════════
# TEMPLATE PROGETTO — questo file è ESCLUSO dalla build (inizia con _).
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

sample: false      # true solo per i progetti campione del prototipo
draft: false       # true = nascosto dal sito
---
