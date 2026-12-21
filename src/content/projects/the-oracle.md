---
# PROGETTO VERO (inventario 20/12/2026) — descrizioni BOZZA da rivedere con Gabriele.
# Immagini vere copiate dalla repo del portfolio attuale (ok di Gabriele, 20/12/2026).
title_en: "The Oracle"
title_it: "The Oracle"
year: 2026
role_en: "UI/UX design"
role_it: "UI/UX design"
category: { id: "uiux", en: "UI/UX Design", it: "UI/UX Design" }
tags: ["webapp", "tarot", "interface"]
order: 4
size: "l"
cover: { from: "#2a0a4a", to: "#7b2ff7", motif: "star", ink: "#f3e8ff" }
coverImage: "/images/the-oracle/cover.jpg"
coverTile: "/images/the-oracle/cover-tile-v2.jpg"
gallery:
  - { src: "/images/the-oracle/01-question.jpg", caption_en: "Asking the oracle", caption_it: "La domanda all'oracolo" }
  - { src: "/images/the-oracle/02-answer.jpg", caption_en: "The answer", caption_it: "La risposta" }
  - { src: "/images/the-oracle/03-history.jpg", caption_en: "Reading history", caption_it: "Storico delle letture" }
link: "https://lelevisione.github.io/gabrieleruffini_portfolio/projects/oracle-webapp"
linkLabel_en: "View case study"
linkLabel_it: "Vedi il case study"
description_en: "A web app that turns a tarot reading into a small digital ritual: draw, reveal and interpretation in a calm, mystical interface."
description_it: "Una web app che trasforma una lettura di tarocchi in un piccolo rituale digitale: estrazione, rivelazione e interpretazione in un’interfaccia calma e mistica."
sample: false
# Case study riciclata 1:1 dal portfolio attuale (testi EN originali).
caseStudy:
  accent:
    primary: '#00e5ff'
    secondary: '#ff2bd6'
  title: The Oracle
  eyebrow: UI/UX · MOTION DESIGN · DEVELOPMENT
  tagline: Transforming the simple Magic 8-Ball mechanic into a cinematic ritual wrapped in purple hues.
  subtagline: 'Where UX meets wonder: a 10-second utility transformed into a two-minute ritual.'
  meta:
  - label: Role
    value: UI/UX, Motion & Dev
  - label: Duration
    value: 2 Weeks
  - label: Type
    value: Solo Side Project
  - label: Platform
    value: iOS Web App
  demoUrl: https://from-layer-67298225.figma.site/
  cover: /assets/img/projects/oracle-webapp.jpg
  gallery:
  - /assets/img/projects/oracle-webapp-question.jpg
  - /assets/img/projects/oracle-webapp-answer.jpg
  - /assets/img/projects/oracle-webapp-history.jpg
  sections:
  - heading: The Experience
    intro: A choreographed four-step sequence, attraction to revelation, built to feel both mystical and
      satisfying.
    items:
    - icon: sparkles
      title: 1. Attraction
      text: A soft gradient and floating particles draw the eye toward the luminous crystal sphere at
        the center.
    - icon: message
      title: 2. Question
      text: 'Tapping the orb lifts a glass-effect button, and a modal slides up with heavy haptic feedback:
        a single thump.'
    - icon: zap
      title: 3. Revelation
      text: The question dissolves into shimmering mist; the sphere pulses three times and explodes into
        a 360° particle trail.
    - icon: sticky-note-text
      title: 4. Answer
      text: A parchment-style card fades in, revealing your mystical fortune with cinematic flair.
  - heading: Visual Language
    intro: Every pixel crafted to evoke mysticism through colour, typography, lighting, and motion.
    items:
    - icon: colors-swatch
      title: Colour Alchemy
      text: 'Deep radial purple (#1A0B2E to #4C1D95) backdrop, aurora accents (#C084FC), and prophetic
        gold (#FBBF24).'
    - icon: text-cursor
      title: Typography
      text: Cinzel Decorative for mystical titles, Inter for maximum body readability.
    - icon: lightbulb
      title: Lighting System
      text: 'A 3-layer glow simulates glass refraction: 25% white inner, 45% purple outer, 70% violet
        edge.'
    - icon: move
      title: Motion Physics
      text: Custom curves running at 60fps, particle physics with 0.35 drag for a "magnetic" feel, and
        a 12% screen flash on rare hits.
  - heading: Micro-interactions & Feedback
    intro: Tactile details that make the digital feel physical and delightfully responsive.
    items:
    - icon: target
      title: Touch Ripple
      text: The ripple originates from the exact finger coordinates, reinforcing direct manipulation.
    - icon: vibrate
      title: Haptic Feedback
      text: A light tap on touch and a medium impact on revelation, for tactile satisfaction.
    - icon: audio-waveform
      title: Audio Layer
      text: A gentle wind loop plus a crystalline F♯6 ping, synced to peak luminosity (optional).
    - icon: square-alert
      title: Playful Error
      text: An empty question makes the sphere shake ±4px and tint magenta, skipping the usual alert box
        entirely.
  - heading: Gamified Rarity System
    intro: A 2% "Golden Prophecy" creates a jackpot moment that users can't help but share.
    stats:
    - value: '20'
      label: Standard Answers
    - value: 2%
      label: Golden Prophecy
    - value: 1.5×
      label: Jackpot Effect
    - value: Viral
      label: Auto Share
    paragraphs:
    - When the ultra-rare 2% Golden Prophecy hits, the entire palette shifts to amber, particles turn
      gold, a crown emoji appears, and confetti bursts across the screen. The share panel opens automatically,
      built to get shared.
  - heading: Accessibility & Inclusivity
    intro: Mysticism for everyone, built with WCAG 2.2 AA compliance and thoughtful inclusive design.
    items:
    - icon: check-double
      title: WCAG 2.2 AA
      text: Purple background and white text achieve a 7.2:1 contrast ratio.
    - icon: zap-off
      title: Reduce Motion
      text: The system setting replaces the particle explosion with a gentle cross-fade.
    - icon: mic
      title: VoiceOver
      text: Every interactive node is labelled; the modal announces "Write your question" on focus.
    - icon: text-align-right
      title: RTL Support
      text: A mirrored layout for Arabic and Hebrew, tested and functional.
  - heading: Technical Performance
    intro: 'Cinematic visuals without compromising speed: gradients and glows are generated via code.'
    stats:
    - value: 6.3 MB
      label: Total App Size
    - value: <150 KB
      label: Image Assets
    - value: 60 FPS
      label: Motion Smoothness
    - value: 0ms
      label: Network Latency
    paragraphs:
    - A stateless generation engine based on timestamp microseconds delivers instant responses with zero
      network calls, and every visual effect renders in real time at 60fps.
  - heading: Future Iterations
    intro: Next-level experiences to expand The Oracle's mystical universe.
    items:
    - icon: watch
      title: Apple Watch Companion
      text: Rotate the digital crown to "charge" the sphere's energy before revelation.
    - icon: camera
      title: AR Mode
      text: Place the crystal on a real table; a particle fountain cascades onto the room floor.
    - icon: globe
      title: Localization Pipeline
      text: EN, ES, JP, HI, plus dynamic lunar-calendar-based responses.
  quote:
    text: By wrapping a simple random text generator in cinematic visuals, tactile feedback, and a 2%
      jackpot moment, The Oracle transforms a 10-second utility into a 2-minute ritual users genuinely
      feel.
    attribution: Design philosophy
    coda: The best UX feels like wonder.
  tools:
  - Figma
  - Motion design
  - Haptics
---
