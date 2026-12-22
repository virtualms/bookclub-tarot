# Research & Technical Decisions: Tabletop Left-Side Deck & Streamlined Quick Commands

**Feature**: `006-table-deck-layout` | **Date**: 2026-12-22

## Decision 1: Dedicated `DeckStack` Component Inside `.reading-table`

- **Decision**: Extract the physical tarot deck stack out of `DeckAltar` into a dedicated `src/components/DeckStack.tsx` component rendered immediately to the left of `SpreadGrid` inside a `<div className="reading-table">` container in `src/App.tsx`.
- **Rationale**:
  - Physically unifies the deck and the 5-card spread on the same tabletop plane so slot `01`–`05` card artwork and the deck silhouette align horizontally along the same top baseline.
  - Keeps `IcebreakerSpotlight` cleanly spanning the full width *above* `.reading-table` so activating the spotlight never shifts or misaligns the left-side deck relative to the card slots.
  - Simplifies Presentation Mode: hiding `DeckAltar` and `DeckStack` leaves `.reading-table--presentation` cleanly devoted to `SpreadGrid` alone.
- **Alternatives considered**:
  - *Making the deck an `<li>` inside `SpreadGrid`'s `<ol>`*: Rejected because `<ol>` represents the ordered 5-card reading spread (`01`–`05`); mixing the deck into the ordered card list would break screen-reader list counts ("list of 6 items" instead of 5 card slots) and complicate drag-and-drop / Presentation Mode slot logic.

## Decision 2: Responsive Breakpoints for Left-Side vs. Compact Mobile Placement

- **Decision**:
  - **Desktop (`> 1120px`)**: `.reading-table` uses `grid-template-columns: minmax(140px, 168px) minmax(0, 1fr)` beside the 5-column spread, separated by a subtle golden hairline divider.
  - **Tablet (`761px–1120px`, including `768×1024` iPad portrait)**: `.reading-table` stays side-by-side (`grid-template-columns: 128px minmax(0, 1fr)`) beside the 3-column spread (~176px per card at `768px`, zero crowding and zero horizontal overflow).
  - **Mobile (`<= 760px`, including `390×844` and `320×667`)**: `.reading-table` stacks cleanly into `grid-template-columns: 1fr` with `.deck-station` rendering as a compact, centered tabletop strip above the 2-column (or 1-column at `<=360px`) spread so cards retain generous width while the deck stays tactile and `>=44×44px`.
- **Rationale**: Preserves the natural left-side deck feeling on both desktop and iPad/tablet screens without shrinking cards on narrow phones.
- **Alternatives considered**:
  - *Forcing side-by-side on 390px/320px phones*: Rejected because it would squeeze card artwork below legible widths or induce horizontal overflow.

## Decision 3: Deck Affordance & Removing Redundant Controls

- **Decision**: Remove `<p className="drawn-counter">`, `<p className="deck-hint-text">`, and `.btn--primary[data-action="draw-one"]` from `DeckAltar.tsx`, and delete dead i18n keys (`drawnCounter`, `drawCardCta`, `emptyTableHint`) from `src/data/i18n.ts`. Display a concise visual cue directly beneath the tabletop deck (`✦ Tocca per pescare` / `✦ Tap to draw`, switching to `✦ Stesa completa` / `✦ Spread full` when 5 cards are drawn) alongside a matching top label (`Mazzo` / `Deck`) aligned with `.slot-index`.
- **Rationale**: Directly fulfills the user's request ("Per pescare una carta basta cliccare sul mazzo. Rimane comunque il menu dei comandi veloci. Rimuovi il commento '1 di 5 carta pescata'"), maximizes vertical space for the spread, and keeps the codebase free of dead strings and styles per Constitution Principle I.
- **Alternatives considered**:
  - *Visually hiding `drawn-counter` with `sr-only`*: Rejected because screen-reader users already receive polite live announcements (`announceDrawn`, `announceDealt`, `announceReset`) whenever the spread changes, and the user explicitly requested removing the counter comment.
