---
# PROGETTO VERO (inventario 20/12/2026) — descrizioni BOZZA da rivedere con Gabriele.
# Immagini vere copiate dalla repo del portfolio attuale (ok di Gabriele, 20/12/2026).
# Link esterno: slug del case study attuale da verificare (non inventato).
title_en: "On Display"
title_it: "On Display"
year: 2026
role_en: "XR design & development"
role_it: "Design e sviluppo XR"
category: { id: "xr", en: "XR Design", it: "XR Design" }
tags: ["exhibition", "immersive", "interaction"]
order: 11
size: "l"
cover: { from: "#0f4c5c", to: "#00c2d1", motif: "columns", ink: "#eafcff" }
coverImage: "/images/on-display/cover.jpg"
coverTile: "/images/on-display/cover-tile-v2.jpg"
gallery:
  - { src: "/images/on-display/01-museum.jpg", caption_en: "The virtual museum", caption_it: "Il museo virtuale" }
  - { src: "/images/on-display/02-character-controller.jpg", caption_en: "Character controller", caption_it: "Character controller" }
description_en: "An immersive exhibition experience: artworks and objects are staged in virtual space, to be explored up close and at your own pace."
description_it: "Un’esperienza espositiva immersiva: opere e oggetti sono messi in scena nello spazio virtuale, da esplorare da vicino e al proprio ritmo."
sample: false
# Case study riciclata 1:1 dal portfolio attuale (testi EN originali).
caseStudy:
  accent:
    primary: '#a5d8f0'
    secondary: '#c3bce9'
  title: 'On Display: A Curator''s Choice'
  eyebrow: XR · UNITY 3D · INTERACTIVE MUSEUM EXPERIENCE
  tagline: An interactive virtual museum where you become the curator of your own collection.
  subtagline: Built in Unity 6 on the Universal Render Pipeline.
  meta:
  - label: Year
    value: '2026'
  - label: Role
    value: XR Design & Development
  cover: /assets/img/projects/on-display.jpg
  gallery:
  - /assets/img/projects/on-display-museum.jpg
  - /assets/img/projects/on-display-character-controller.jpg
  sections:
  - heading: The Concept
    intro: 'The objective was to merge 3D exploration with edutainment: explore, interact, learn through
      a mini-game, then move to the next piece.'
    stats:
    - value: 100%
      label: Real-time 3D
    - value: 60 FPS
      label: Optimization
    - value: Full
      label: Interactivity
  - heading: Three Mini-Games
    intro: Art-history learning, turned into play.
    items:
    - icon: check-double
      title: True or False
      text: Critical analysis to tell originals from copies.
    - icon: map-pin
      title: Art Geography
      text: Spatial placement of artworks onto a map.
    - icon: calendar-range
      title: Timeline
      text: Chronological ordering of masterpieces.
  - heading: Technical Architecture
    intro: Six pillars of Unity development, from scene construction to problem solving.
    items:
    - icon: blocks
      title: Level Design & Rendering
      text: Modular prefab architecture with occlusion culling and custom LOD generation.
    - icon: grid-3x3
      title: Software Architecture
      text: 'SOLID principles: observer-pattern events, interfaces, a finite state machine, a singleton
        GameManager.'
    - icon: zap
      title: Real-time Optimization
      text: Mixed lighting, baked GI with light probes, reflection probes and PBR materials.
    - icon: audio-waveform
      title: NPC & Audio Systems
      text: NavMesh-driven characters with 3D spatialised sound and dynamic subtitles.
  - heading: Problem Solving
    intro: A recurring conflict between the Character Controller and manual scene transitions needed a
      careful fix.
    paragraphs:
    - 'During scene changes, the Character Controller''s internal physics kept overriding direct Transform
      changes, silently undoing the intended repositioning. The fix: a coroutine that disables the Character
      Controller, applies the Transform change, waits one frame, then re-enables the controller, giving
      Unity''s registry time to register the new position before physics takes back over.'
  quote:
    text: On Display demonstrates advanced real-time 3D development combining software architecture, interactive
      design, and performance optimization to create an engaging educational experience.
    attribution: Project takeaway
  tools:
  - Unity 3D
  - C#
  - Blender
---
