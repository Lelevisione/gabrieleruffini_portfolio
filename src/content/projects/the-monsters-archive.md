---
# PROGETTO VERO (inventario 20/12/2026), descrizioni BOZZA da rivedere con Gabriele.
# Immagini vere copiate dalla repo del portfolio attuale (ok di Gabriele, 20/12/2026).
# Nota inventario: Anche su Behance, 9 moduli (ottobre 2026).
# Immagini case study ritagliate dai moduli Behance a 2800px il 21/12/2026.
title_en: "The Monsters Archive"
title_it: "The Monsters Archive"
year: 2026
role_en: "XR design & development"
role_it: "Design e sviluppo XR"
category: { id: "xr", en: "XR Design", it: "XR Design" }
tags: ["gaussian splatting", "archive", "3D"]
order: 6
size: "xl"
cover: { from: "#12002e", to: "#3a0ca3", motif: "checker", ink: "#e0fbfc" }
coverImage: "/images/the-monsters-archive/cover.jpg"
coverTile: "/images/the-monsters-archive/cover-tile-v2.jpg"
gallery:
  - { src: "/images/the-monsters-archive/01-reveal.jpg", caption_en: "Revealing the monsters", caption_it: "La rivelazione dei mostri" }
  - { src: "/images/the-monsters-archive/02-essay.jpg", caption_en: "Visual essay", caption_it: "Saggio visivo" }
  - { src: "/images/the-monsters-archive/03-blindbox.jpg", caption_en: "Blind box", caption_it: "Blind box" }
link: "https://www.behance.net/gallery/257576593/The-Monsters-Archive"
linkLabel_en: "View on Behance"
linkLabel_it: "Vedi su Behance"
description_en: "An immersive archive built with Gaussian Splatting: scanned spaces and objects become an explorable collection of “monsters” to wander through."
description_it: "Un archivio immersivo costruito con Gaussian Splatting: spazi e oggetti scansionati diventano una collezione esplorabile di “mostri” da attraversare."
sample: false
# Case study ristrutturata: hero come le altre, corpo dedicato in
# src/components/MonstersArchiveBody.astro che replica modulo per modulo
# l'impaginazione della presentazione Behance (9 moduli).
caseStudy:
  # Testi e immagini 1:1 dalla presentazione Behance (ottobre 2026),
  # impaginati nel linguaggio case study attuale. Inglese esatto dalla
  # presentazione, italiano traduzione fedele e completa: segue il
  # toggle EN/IT del sito.
  bilingual: true
  accent:
    primary: '#e652c2'
    secondary: '#8ed5f3'
  title: The Monsters Archive
  eyebrow:
    en: "XR · GAUSSIAN SPLATTING · DIGITAL HERITAGE"
    it: "XR · GAUSSIAN SPLATTING · PATRIMONIO DIGITALE"
  tagline:
    en: "A live 3D archive of Labubu, built like a museum."
    it: "Un archivio 3D dal vivo di Labubu, costruito come un museo."
  meta:
  - label: { en: "Role", it: "Ruolo" }
    value: { en: "Capture & Digital Heritage Design", it: "Cattura e design del patrimonio digitale" }
  - label: { en: "Method", it: "Metodo" }
    value: "Gaussian Splatting"
  - label: "Stack"
    value: "Three.js + Spark"
  - label: { en: "Year", it: "Anno" }
    value: '2026'
  demoUrl: https://lelevisione.github.io/grafica3D/index.html
  cover: /images/the-monsters-archive/cover-hero.jpg
  gallery: []
  sections: []
  tools:
  - Gaussian Splatting
  - Three.js
  - Spark
  - SuperSplat
---
