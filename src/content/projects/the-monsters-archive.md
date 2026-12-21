---
# PROGETTO VERO (inventario 20/12/2026) — descrizioni BOZZA da rivedere con Gabriele.
# Immagini vere copiate dalla repo del portfolio attuale (ok di Gabriele, 20/12/2026).
# Nota inventario: Anche su Behance, 9 moduli.
title_en: "The Monsters Archive"
title_it: "The Monsters Archive"
role_en: "XR design & development"
role_it: "Design e sviluppo XR"
category: { id: "xr", en: "XR Design", it: "XR Design" }
tags: ["gaussian splatting", "archive", "3D"]
order: 5
size: "xl"
cover: { from: "#12002e", to: "#3a0ca3", motif: "checker", ink: "#e0fbfc" }
coverImage: "/images/the-monsters-archive/cover.jpg"
coverTile: "/images/the-monsters-archive/cover-tile-v2.jpg"
gallery:
  - { src: "/images/the-monsters-archive/01-reveal.jpg", caption_en: "Revealing the monsters", caption_it: "La rivelazione dei mostri" }
  - { src: "/images/the-monsters-archive/02-essay.jpg", caption_en: "Visual essay", caption_it: "Saggio visivo" }
  - { src: "/images/the-monsters-archive/03-blindbox.jpg", caption_en: "Blind box", caption_it: "Blind box" }
link: "https://www.behance.net/gallery/257576593"
linkLabel_en: "View on Behance"
linkLabel_it: "Vedi su Behance"
description_en: "An immersive archive built with Gaussian Splatting: scanned spaces and objects become an explorable collection of “monsters” to wander through."
description_it: "Un archivio immersivo costruito con Gaussian Splatting: spazi e oggetti scansionati diventano una collezione esplorabile di “mostri” da attraversare."
sample: false
# Case study riciclata 1:1 dal portfolio attuale (testi EN originali).
caseStudy:
  accent:
    primary: '#a5d8f0'
    secondary: '#c3bce9'
  title: The Monsters Archive
  eyebrow: XR · GAUSSIAN SPLATTING · DIGITAL HERITAGE
  tagline: Three collectible figures, captured with Gaussian Splatting and treated as objects worthy of
    real archival study.
  subtagline: 'A live 3D archive of Labubu, built around a question: what happens when heritage digitization
    is pointed at a mass-produced toy instead of a monument?'
  meta:
  - label: Role
    value: Capture & Digital Heritage Design
  - label: Method
    value: Gaussian Splatting
  - label: Stack
    value: Three.js + Spark
  - label: Year
    value: '2026'
  demoUrl: https://lelevisione.github.io/grafica3D/index.html
  cover: /assets/img/projects/the-monsters-archive.jpg
  gallery:
  - /assets/img/projects/the-monsters-archive-blindbox.jpg
  - /assets/img/projects/the-monsters-archive-reveal.jpg
  - /assets/img/projects/the-monsters-archive-essay.jpg
  sections:
  - heading: The Concept
    intro: 'Labubu, the flagship character of Kasing Lung''s "The Monsters" universe and Pop Mart''s best-selling
      collectible, is not the kind of object heritage digitization usually touches: no monument, no unique
      original, one of hundreds of thousands of identical units. That mismatch is the point.'
    paragraphs:
    - 'Three physical figures (a plush pink Labubu, a grey variant, and a Coca-Cola themed edition) were
      scanned with Gaussian Splatting and brought into the browser as real-time, orbit-able 3D objects,
      sitting inside a site built like an archive: numbered essay sections, a reading room typeface, ambient
      music, footnotes. The 3D viewer is the centrepiece, but it is deliberately surrounded by the scholarly
      apparatus that usually justifies calling something "heritage" in the first place.'
  - heading: Annotated Details
    intro: Clicking a highlighted point on the model opens a written entry on that specific detail, the
      way a museum wall label works, except some of these entries are about the capture process itself.
    items:
    - icon: link
      title: The Ring
      text: 'The security clasp stitched into the hood becomes a case study in its own right: the exact
        point where a toy becomes a fashion accessory, and a single point of failure for an object that
        resells for far more than its retail price.'
    - icon: shield
      title: The Label
      text: 'The QR-coded authenticity tag, read against the paradox of verifying originality on an object
        that never had an original: a blind-box figure serialized from unit one, now defended with anti-counterfeit
        tech against "Lafufu" fakes.'
    - icon: eye
      title: The Snout
      text: 'Where the fur body meets the injection-molded vinyl face, the capture itself starts to fail:
        dense, irregular fur generates floaters the smooth vinyl doesn''t, and the annotation says so
        directly. The limits of Gaussian splatting become part of the exhibit.'
  - heading: The Archive
    intro: Five essay pages frame the object from five different angles, each with its own sourced, cited
      research rather than paraphrased trivia.
    items:
    - icon: book-open
      title: The Monsters
      text: The 2015 picture-book trilogy, its nine principal characters, and the shift from Hong Kong
        art-toy subculture to Pop Mart mass production.
    - icon: star
      title: Kasing Lung
      text: The designer's biography, from a Dutch childhood spent drawing in a family restaurant to exhibitions
        alongside Takashi Murakami.
    - icon: building-community
      title: Pop Mart
      text: The blind-box business model, the 2020 Hong Kong IPO, and the 2024 to 2025 revenue explosion
        driven by celebrity virality.
    - icon: square-alert
      title: Blind Spot
      text: A critical section on the supply-chain labor behind the toy, blind-box gambling psychology,
        and the environmental cost of disposable collectibles.
  - heading: Critical Framework
    intro: The project does not stop at description. It applies real heritage and media theory to ask
      whether digitizing a toy is a democratizing act or a category error.
    paragraphs:
    - Walter Benjamin's writing on mechanical reproduction and the "aura" of an original is reopened by
      Latour and Lowe's argument that aura can migrate to a good facsimile, and tested directly against
      Laurajane Smith's claim that heritage itself is not a fixed set of worthy objects but an "Authorized
      Heritage Discourse" that decides what counts. Adorno's warning that musealization is a "mortifying
      process" sits deliberately unresolved next to the counter-argument that scanning a disposable object
      might be exactly the critical act worth taking.
    - None of this is decoration. The China Labor Watch investigation into the factory supply chain, the
      peer-reviewed research on blind-box gambling mechanics, and the PVC and microplastic data on the
      object's material afterlife are all cited from real, dated sources, listed in full on the site's
      own references page.
  - heading: Under the Hood
    intro: Built with Three.js and Spark, a Gaussian Splatting renderer that plugs directly into the Three.js
      pipeline rather than replacing it.
    stats:
    - value: '3'
      label: Captured figures
    - value: .spz
      label: Compressed splat format
    - value: <100MB
      label: Per model, GitHub-hosted
    - value: '3'
      label: Annotated hotspots
    paragraphs:
    - Models were processed in SuperSplat and served as .spz, a compressed splat format roughly ten times
      smaller than raw .ply, small enough to sit directly in the repository with no external hosting dependency.
      OrbitControls handle the drag-to-orbit interaction, and antialiasing is deliberately disabled, a
      requirement of the Spark renderer rather than an oversight.
  quote:
    text: 'To 3D-scan such an object is to reproduce a reproduction: a facsimile of a commodity. Digitizing
      it, and in doing so also capturing the manufacturing flaws caused by production ramped up to meet
      demand, is an important critical act.'
    attribution: Blind Spot, critical analysis section
  tools:
  - Gaussian Splatting
  - Three.js
  - Spark
  - SuperSplat
---
