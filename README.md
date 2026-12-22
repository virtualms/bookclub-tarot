# Tarocchi del Book Club · Bookclub Tarot

Un'applicazione web statica **React + TypeScript** pensata per **GitHub Pages** in stile **Midnight Celestial & Art Nouveau** per animare la discussione del tuo club del libro con fino a **5 Arcani Maggiori**.

## Funzionalità principali

- **Pesca fino a 5 carte uniche** dai 22 Arcani Maggiori (pesca singola o stesa rapida `1`–`5` carte, flip 3D fluido e interrompibile tramite Motion, e blocco rigoroso a 5 carte).
- **5 Modificatori Narrativi Opzionali**: nessuno di default per lasciare ogni carta libera; su qualsiasi carta pescata puoi scegliere, estrarre a caso o rimuovere un modificatore (_Ambientazione e Atmosfera_, _Personaggio e Motivazione_, _Punto di Svolta_, _Tensione Nascosta_, _Risonanza ed Eredità_).
- **Descrizione & Spunti di Discussione**: cliccando qualsiasi carta si apre una finestra modale accessibile con interpretazione narrativa e **4 domande mirate** per il book club, con transizioni fluide e navigazione `←` / `→` tra le carte pescate.
- **Bilingue Italiano (predefinito) & Inglese**: cambio lingua istantaneo senza perdere la stesa attiva né ricaricare le carte già sul tavolo.
- **Persistenza locale & Copia Guida**: la stesa e la lingua sopravvivono al ricaricamento della pagina; con un clic copi l'intera guida formattata negli appunti (con fallback testuale accessibile).
- **Accessibile & Responsive**: WCAG AA, navigazione da tastiera, `<MotionConfig reducedMotion="user">` + `prefers-reduced-motion`, layout adattivo desktop, tablet e mobile.

## Stack Tecnologico

- **React 19 + TypeScript 5 (`strict`) + Vite 6 + Motion (`motion/react`) + CSS Design Tokens**.
- **Output statico puro (`dist/`)** con percorsi relativi (`base: './'`) e `public/.nojekyll`.
- **Architettura modulare**: dominio puro (`src/domain/`, `src/data/`, `src/storage/`), hook di sessione (`src/hooks/useReadingSession.ts`), preset di animazione centralizzati (`src/motion/presets.ts`), e componenti UI isolati (`src/components/`).
- **Qualità & Test**: ESLint 9 (`typescript-eslint`, `react-hooks`, `react-refresh`), Stylelint, Prettier, Vitest + `@testing-library/react` + `axe-core`, Playwright E2E + `@axe-core/playwright`.

## Comandi Locali

```bash
npm install          # Installa le dipendenze
npm run dev          # Avvia il server locale di sviluppo (Vite + React HMR)
npm run verify       # Format, ESLint, Stylelint, Typecheck, Unit/Integration tests, Build
npm run test:e2e     # Esegue i test Playwright (desktop, tablet, mobile + axe WCAG AA)
npm run preview      # Anteprima locale della build statica dist/
```

## Autobuild & Deploy su GitHub Pages (`master` push)

Il workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) si attiva automaticamente ad ogni `push` su `master` (e su ogni `pull_request` verso `master`):

1. Installa le dipendenze con `npm ci`, esegue `npm run verify` (formattazione, ESLint TS/TSX, Stylelint, typecheck, test Vitest, build React in `dist/`) e i test Playwright E2E + WCAG AA.
2. Archivia il bundle statico `dist/` come artifact (`bookclub-tarot-dist`).
3. Sui push verso `master` pubblica automaticamente `dist/` su GitHub Pages tramite `actions/deploy-pages` (bloccando la pubblicazione se qualsiasi controllo fallisce).

Nelle impostazioni del repository GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
