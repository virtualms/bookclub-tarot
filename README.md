# Tarocchi del Book Club · Bookclub Tarot

Un'applicazione web statica pensata per **GitHub Pages** in stile **Midnight Celestial & Art Nouveau** per animare la discussione del tuo club del libro con fino a **5 Arcani Maggiori**.

## Funzionalità principali

- **Pesca fino a 5 carte uniche** dai 22 Arcani Maggiori (pesca singola o stesa rapida `1`–`5` carte, flip 3D fluido e blocco rigoroso a 5 carte).
- **5 Modificatori Narrativi Opzionali**: nessuno di default per lasciare ogni carta libera; su qualsiasi carta pescata puoi scegliere, estrarre a caso o rimuovere un modificatore (_Ambientazione e Atmosfera_, _Personaggio e Motivazione_, _Punto di Svolta_, _Tensione Nascosta_, _Risonanza ed Eredità_).
- **Descrizione & Spunti di Discussione**: cliccando qualsiasi carta si apre una finestra dedicata con interpretazione narrativa e **4 domande mirate** per il book club, con navigazione `←` / `→` tra le carte pescate.
- **Bilingue Italiano (predefinito) & Inglese**: cambio lingua istantaneo senza perdere la stesa attiva.
- **Persistenza locale & Copia Guida**: la stesa e la lingua sopravvivono al ricaricamento della pagina; con un clic copi l'intera guida formattata negli appunti (con fallback testuale accessibile).
- **Accessibile & Responsive**: WCAG AA, navigazione da tastiera, `prefers-reduced-motion`, layout adattivo desktop, tablet e mobile.

## Stack Tecnologico

- **Vite 6 + TypeScript 5 (`strict`) + Semantic HTML5 + Vanilla CSS (Design Tokens)** — **zero dipendenze runtime**.
- **Output statico puro (`dist/`)** con percorsi relativi (`base: './'`) e `public/.nojekyll`.
- **Qualità & Test**: ESLint 9, Stylelint, Prettier, Vitest + Testing Library + `axe-core`, Playwright E2E + `@axe-core/playwright`.

## Comandi Locali

```bash
npm install          # Installa le dipendenze di sviluppo
npm run dev          # Avvia il server locale di sviluppo
npm run verify       # Format, ESLint, Stylelint, Typecheck, Unit/Integration tests, Build
npm run test:e2e     # Esegue i test Playwright (desktop, tablet, mobile + axe WCAG AA)
npm run preview      # Anteprima locale della build statica dist/
```

## Deploy su GitHub Pages

Il workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) esegue automaticamente `npm run verify` e i test Playwright E2E su ogni push/PR, e pubblica `dist/` su GitHub Pages tramite `actions/deploy-pages`.

Nelle impostazioni del repository GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
