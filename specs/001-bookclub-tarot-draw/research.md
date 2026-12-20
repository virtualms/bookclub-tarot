# Phase 0 Research: Bookclub Tarot Discussion App (GitHub Pages)

**Feature**: `001-bookclub-tarot-draw` | **Date**: 2026-12-20

This document resolves all technical stack, architecture, graphic design, accessibility,
testing, and GitHub Pages deployment decisions before Phase 1 design.

---

## 1. Core Technology Stack for GitHub Pages

### Decision
Use **Vite 6 + TypeScript 5 (strict) + Semantic HTML5 + Vanilla CSS (Custom Properties)**
compiling to a **100% static HTML/CSS/JS bundle (`dist/`)** deployed to GitHub Pages via
GitHub Actions (`actions/deploy-pages`), with **zero runtime third-party UI frameworks**.

### Rationale
- **Native GitHub Pages compatibility**: The production build outputs pure static files
  (`index.html`, hashed CSS/JS assets) with zero server requirements and relative asset
  paths (`base: './'`), working seamlessly on both `https://<user>.github.io/<repo>/` and
  custom domains.
- **Constitution Principle I (Code Quality)**: TypeScript (`strict: true`,
  `noUncheckedIndexedAccess: true`) catches missing Italian/English translations, invalid
  card indices, and illegal state transitions at compile time.
- **Constitution Principle III (Maintainability & Simplicity / YAGNI)**: A focused single-
  screen tarot reading table does not need a 45KB+ virtual-DOM framework. Clean, modular
  TypeScript view controllers over semantic HTML5 (`<main>`, `<section>`, `<dialog>`,
  `<button>`) keep dependencies minimal, initial JS/CSS bundle tiny (<40KB gzipped), and
  code readable for years.
- **Constitution Principle V (Visual Craft & Graphics)**: Vanilla CSS custom properties,
  CSS Grid/Flexbox, and native 3D transforms (`perspective`, `transform-style: preserve-3d`,
  `backface-visibility: hidden`) give direct, silky 60fps control over ornate Art Nouveau
  framing, velvet radial gradients, gold-foil shimmer accents, and 3D card flips.

### Alternatives Considered
| Alternative | Why Not Chosen |
|-------------|----------------|
| **No-build raw HTML/CSS/JS** | Loses compile-time TypeScript safety across 22 bilingual card schemas, lacks clean module bundling/minification, and complicates automated Vitest + coverage pipelines. GitHub Pages natively supports GitHub Actions builds, giving us strict quality gates with pure static output. |
| **React / Vue + Tailwind CSS** | Unnecessary runtime and build complexity for a single-page tabletop app; Tailwind utility classes are awkward for bespoke Art Nouveau decorative borders, custom keyframes, and complex 3D card-flip layers compared to semantic CSS tokens. |
| **Jekyll / Astro / Eleventy** | Designed for multi-page blogs/content sites; adds extra toolchain complexity (Ruby for Jekyll, templating layers for Astro/11ty) with no benefit for a client-side interactive reading table. |

---

## 2. Custom Tarot Artwork Strategy (Midnight Celestial & Art Nouveau)

### Decision
Adopt a **hybrid collector-deck artwork architecture**:
1. **Gemini-Generated Bespoke Illustrations (`public/cards/*.webp`)**: Generate **23
   original illustrations** (1 ornate celestial card back + all **22 Major Arcana** cards,
   `00-fool.webp` through `21-world.webp`) using Gemini image generation (`image-generator`
   / Nano Banana) guided by a strict shared **Midnight Celestial & Art Nouveau** art
   direction prompt (deep midnight indigo `#0b1026`, burnished gold linework, Alphonse
   Mucha–inspired ornamental motifs, jewel tones, **zero embedded text**).
2. **WebP Optimization & On-Demand Loading**: Optimize every illustration to **WebP** at
   Retina tarot dimensions (`600×960`, exact `5:8` aspect ratio, ~40–70KB each). On initial
   load, only `card-back.webp` (~50KB) is fetched immediately; each drawn card's artwork
   loads on demand when drawn (max 5 cards per reading, ~250–350KB total) with explicit
   `width="600" height="960"` attributes (`decoding="async"`) to guarantee zero layout shift.
3. **Unified Vector/CSS Art Nouveau Frame & Crisp Bilingual Typography**: Render a shared
   SVG/CSS burnished-gold filigree border, corner celestial medallions, Roman numeral badge,
   and localized Italian/English title plate around every generated artwork.

### Rationale
- **Genuinely breathtaking visual craft (Principle V)**: Painterly, museum-grade Art
  Nouveau illustrations generated with Gemini deliver emotional depth, rich lighting, and
  symbolic detail far beyond hand-coded geometric SVG shapes.
- **100% deck unity & bilingual clarity**: Keeping text out of the generated images and
  rendering the gold filigree frame, Roman numerals, and Italian/English titles via crisp
  HTML/CSS/SVG guarantees razor-sharp typography in both languages and makes all 22 cards
  feel unmistakably part of one luxury deck.
- **Fast on GitHub Pages**: Modern WebP compression plus on-demand loading of only the
  1–5 drawn cards keeps first paint near-instant and respects mobile bandwidth.
- **Verifiable & resilient**: Automated tests verify every card's WebP asset exists on disk
  and loads with `naturalWidth > 0`, while CSS surfaces provide an ornate fallback frame if
  an image is delayed or unavailable.

### Alternatives Considered
| Alternative | Why Not Chosen |
|-------------|----------------|
| **Pure hand-coded procedural SVG illustrations** | Very small payload, but lacks the painterly richness, depth, and luxury aesthetic requested for a "wonderful design" collector tarot experience. |
| **Unoptimized PNGs or AI-baked text on cards** | Heavy download payload (10–25MB) and breaks bilingual Italian/English titles (plus risks AI typography artifacts). |
| **Unicode emojis / icon-font symbols** | Fails Principle V ("wonderful design", "no generic or unstyled defaults") and `SC-002`. |

---

## 3. Color Tokens, Typography & WCAG AA Contrast

### Decision
Define a centralized **Midnight Celestial & Art Nouveau** design token layer
(`src/styles/tokens.css`) with mathematically verified WCAG AA contrast ratios (>=4.5:1 for
body text, >=3:1 for large display headings and UI controls):

- **Surface Palette**:
  - Table Velvet Base: `#090d1a` (deep midnight indigo) with subtle radial celestial glow `#141c38`
  - Elevated Card / Dialog Surface: `#131b33` & `#192342`
  - Burnished Gold Borders & Accents: `#d6b15e` (decorative) and `#e8ca7e` (interactive text/icons on `#131b33` → contrast ~10.4:1, exceeding AAA!)
  - Warm Ivory Primary Text: `#f5efe2` on `#090d1a` (~16.8:1) and on `#131b33` (~14.5:1)
  - Soft Celestial Silver Secondary Text: `#c9c5d8` on `#131b33` (~9.8:1)
  - Jewel-Tone Card Accents: Deep Sapphire `#243b6b`, Amethyst `#4a2d6b`, Emerald `#1d574c`, Crimson `#7a283b`, Amber `#9e6224` (used behind light filigree/ivory foregrounds or within card illustrations).
- **Typography**:
  - Display / Roman Numerals & Card Titles: `'Cinzel', 'Cormorant Garamond', Georgia, 'Times New Roman', serif`
  - Literary Descriptions & Editorial Subtitles: `'Cormorant Garamond', Georgia, serif` (for display quotes/headings) and `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` (for crisp, effortless reading of discussion hints on small screens).
  - Loaded via Google Fonts with `<link rel="preconnect">` and `display=swap`, with elegant serif/sans system fallbacks so offline or restricted environments remain refined.

### Rationale
- Ensures both atmospheric "collectible tarot deck" richness and effortless legibility when
  reading discussion questions aloud in a dim living room or on a smartphone.

---

## 4. Interaction, Accessibility & Browser Capabilities

### Decision
1. **Card Reveal & Click Flow**:
   - Drawing a card inserts it into the next spread slot (1–5) and triggers a smooth CSS 3D
     flip (`rotateY(180deg) -> rotateY(0deg)` over ~520ms, staggered by ~90ms for quick
     deals of 2–5 cards).
   - Under `@media (prefers-reduced-motion: reduce)`, 3D flips and entrance transitions
     collapse to an instant/gentle opacity reveal (<=120ms, zero rotation/translation).
   - Clicking a card—even mid-flip—immediately opens the Card Detail Dialog cleanly because
     card data is already bound in state.
2. **Card Detail Dialog**:
   - Built on native HTML5 `<dialog>` (`.showModal()`) with clean polyfill-free focus
     trapping, Escape-key handling, backdrop click dismissal, `ArrowLeft`/`ArrowRight`
     spread navigation, and explicit focus restoration back to the triggering card button
     on close.
3. **Reload-Safe Persistence (`localStorage`)**:
   - Persist minimal versioned JSON (`bookclub-tarot:state:v1`) storing `{ version: 1,
     locale: 'it' | 'en', drawnCardIds: string[] }`.
   - On startup, strictly validate version, locale, array length (0–5), uniqueness, and
     membership in the 22-card deck; any invalid/corrupted payload or storage exception
     (e.g., Safari private browsing quota errors) silently falls back to `{ locale: 'it',
     drawnCardIds: [] }`.
4. **Copy Discussion Guide**:
   - Formats the active spread (position lens, Roman numeral, card title, keywords, literary
     description, numbered discussion hints) in the active language (`it` or `en`).
   - Uses `navigator.clipboard.writeText(...)` with polite status confirmation (`aria-live`).
   - If clipboard access is unavailable or rejected, opens a clean inline selectable
     `<textarea>` fallback inside a lightweight copy dialog so users can press Ctrl/Cmd+C
     without losing functionality.

### Alternatives Considered
| Alternative | Why Not Chosen |
|-------------|----------------|
| **Custom `<div>` modal with manual focus-trap library** | Native `<dialog>` provides built-in top-layer stacking, inert background, Escape handling, and zero extra dependencies across all modern browsers. |
| **URL hash state instead of `localStorage`** | User explicitly selected reload-safe local persistence + copy discussion guide (Option B in clarification), keeping URLs clean and avoiding unsolicited history entries. |

---

## 5. Testing, Quality Gates & CI/CD

### Decision
- **Unit & DOM Integration Testing**: **Vitest** + **jsdom** + **`@testing-library/dom`** +
  **`@testing-library/user-event`** + **`axe-core`** (automated accessibility assertions).
- **End-to-End & Cross-Viewport Browser Testing**: **Playwright** (Chromium) verifying
  desktop (`1440×900`) and mobile (`390×844`) layouts, zero horizontal overflow, keyboard
  navigation, reduced-motion behavior, reload persistence, Italian/English switching, and
  `@axe-core/playwright` WCAG AA compliance.
- **Static Quality Tooling**:
  - `tsc --noEmit` (TypeScript strict check)
  - `eslint` (flat config + `typescript-eslint`)
  - `stylelint` (`stylelint-config-standard` tailored for custom properties)
  - `prettier --check`
- **Single-Command Verification**: `npm run verify` executes formatting, JS/TS lint, CSS
  lint, typecheck, unit/integration tests, and production build in sequence.
- **GitHub Pages CI/CD**: `.github/workflows/deploy.yml` runs `npm ci`, `npm run verify`,
  and Playwright E2E checks on push/PR to `main`, and deploys `dist/` to GitHub Pages on
  push to `main` using official `actions/configure-pages@v5`,
  `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.

### Rationale
- Fully satisfies Constitution Principles I, II, III, IV, and V while keeping production
  output 100% static HTML + CSS + JS with zero runtime dependencies.
