---
# PROGETTO VERO (inventario 20/12/2026) — descrizioni BOZZA da rivedere con Gabriele.
# Immagini vere copiate dalla repo del portfolio attuale (ok di Gabriele, 20/12/2026).
# Link esterno: slug del case study attuale da verificare (non inventato).
title_en: "Cooking Python"
title_it: "Cooking Python"
year: 2023
role_en: "UI/UX design"
role_it: "UI/UX design"
category: { id: "uiux", en: "UI/UX Design", it: "UI/UX Design" }
tags: ["app", "food", "interface"]
order: 13
size: "m"
cover: { from: "#2d6a4f", to: "#95d5b2", motif: "blocks", ink: "#081c15" }
coverImage: "/images/cooking-python/cover.jpg"
coverTile: "/images/cooking-python/cover-tile-v2.jpg"
gallery:
  - { src: "/images/cooking-python/01-overview.jpg", caption_en: "App overview", caption_it: "Panoramica dell'app" }
  - { src: "/images/cooking-python/02-ux.jpg", caption_en: "User experience", caption_it: "Esperienza utente" }
  - { src: "/images/cooking-python/03-icons.jpg", caption_en: "Icon set", caption_it: "Set di icone" }
description_en: "A playful cooking app concept where recipes meet code: clear steps, friendly illustrations and an interface that never gets in the way of the pan."
description_it: "Un concept di app di cucina giocoso, dove le ricette incontrano il codice: passaggi chiari, illustrazioni amichevoli e un’interfaccia che non si mette mai tra te e la padella."
sample: false
# Case study riciclata 1:1 dal portfolio attuale (testi EN originali).
caseStudy:
  accent:
    primary: '#00e5ff'
    secondary: '#ff2bd6'
  title: Cooking Python
  eyebrow: UI/UX DESIGN · PYTHON · TKINTER
  tagline: A desktop app for managing a home pantry, built to prove that even tkinter can hold a genuinely
    playful interface.
  subtagline: Object-oriented Python meets a cooking-game aesthetic.
  meta:
  - label: Year
    value: '2023'
  - label: Role
    value: UI/UX & Software Design
  cover: /assets/img/projects/cooking-python.jpg
  gallery:
  - /assets/img/projects/cooking-python-icons.jpg
  - /assets/img/projects/cooking-python-overview.jpg
  - /assets/img/projects/cooking-python-ux.jpg
  sections:
  - heading: The Project
    intro: 'A desktop GUI for tracking a household pantry: what recipes are actually makeable with what
      you have on hand.'
    items:
    - icon: box
      title: Pantry Tracking
      text: A visual, intuitive interface for monitoring household food stock.
    - icon: sticky-note-text
      title: Recipe Feasibility
      text: Checks whether a recipe can be made with the ingredients currently in stock.
    - icon: zap
      title: Automatic Calculations
      text: Cost and calorie counts computed automatically, in real time.
  - heading: Custom Illustrated Icon Set
    intro: Every recipe and ingredient gets its own hand-styled icon, in a soft, cartoon style that nods
      to Cooking Mama and the Nintendo DS era.
    items:
    - icon: colors-swatch
      title: Consistent Style
      text: Soft lines and vivid colour across every single icon in the set.
    - icon: eye
      title: Instant Recognition
      text: Every element reads clearly even at the small sizes used in the interface.
    - icon: sparkles
      title: Personality
      text: The illustrations turn a plain pantry tracker into a playful, characterful app.
  - heading: Design System
    intro: Built on centralised constants rather than scattered hardcoded values, so the interface stays
      consistent as it grows.
    items:
    - icon: blocks
      title: Centralized Style Class
      text: One shared palette, typography and widget style, referenced everywhere instead of repeated.
    - icon: shield
      title: Fallback & Resilience
      text: Filename normalisation, path checks, and automatic fallbacks mean missing assets never crash
        the app.
    - icon: star
      title: Playful Branding
      text: A cartoon chef logo that immediately signals the app's light-hearted character.
  - heading: UX & Accessibility
    intro: The interface is built to guide the user without instructions, keeping the pantry list in view
      at all times.
    items:
    - icon: zap
      title: Instant Feedback
      text: Every selection and action gets an immediate, clear response.
    - icon: target
      title: Smart Selection
      text: Selected recipe cards are visually highlighted with a colour change.
    - icon: grid-3x3
      title: Progressive Disclosure
      text: An ordered grid keeps only the essential details visible on each card.
    - icon: move
      title: Keyboard Accessibility
      text: Focus is managed carefully so the app is fully navigable from the keyboard.
  quote:
    text: A visually coherent, accessible experience, built inside the real constraints of tkinter.
    attribution: Project takeaway
  tools:
  - Python
  - tkinter
  - Pillow
---
