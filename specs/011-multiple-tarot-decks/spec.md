# Feature Specification: Multiple Selectable Decks & "Scrittori Famosi" Deck

**Feature Branch**: `011-multiple-tarot-decks`

**Created**: 2026-12-23

**Status**: Draft

**Input**: User description: "voglio dare la possibilità di avere vari mazzi di gioco, no solo quello \"classis\". Cominciamo inserendo il mazzo \"Scrittori famosi\". Anch'esso è composto da 22 carte di scrittori famosi, rese nello stesso stile artistico delle altre carte. Nella pagina di lettura tarocchi deve essere possibile selezionare tramite menù a tendina il mazzo. Il predefinito è quello classico. In album deve essere inserito il filtro per il mazzo. Per le immagine va sempre usato NAno Banana 3 per la generazione. Se hai dei 429 segnalami alla fine le immagini mancanti e le aggiungo io."

## Clarifications

### Session 2026-12-23

- Q: How should card identifiers and image assets be structured across multiple decks so shareable links never break? → A: Every card across all decks must use a globally unique, deck-prefixed identifier (rather than bare numbers alone) that preserves backward compatibility with existing shareable links, and card artwork must be organized in separate per-deck folders (e.g., `classic/`, `writers/`, and future deck folders).
- Q: What should happen on the Tarot Reading page if the user selects a different deck while 1 to 5 cards are already drawn on the table? → A: Immediately clear the table and start a fresh shuffled reading with the newly selected deck (keeping language, face-down, and reduced-motion settings).
- Q: Which deck filter should be selected by default when a user opens the Album page? → A: Default to **Classico** / **Classic** (showing 22 cards, matching the Reading page default), while allowing the user to switch to **Scrittori famosi** / **Famous Writers** or **Tutti i mazzi** / **All decks**.
- Q: Should the "Scrittori famosi" deck reuse the existing celestial card back artwork or have its own deck-specific card back image? → A: Generate and use a dedicated card back image inside each deck's subfolder (22 fronts + 1 deck-specific back per deck).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Select Active Deck via Dropdown on the Reading Page (Priority: P1)

Participants on the **Tarot Reading** page can choose which tarot deck to play with using a clearly labeled dropdown menu in the reading controls bar. By default, the **Classico** (**Classic**) deck is selected. Choosing **Scrittori famosi** (**Famous Writers**) immediately switches the reading table to a freshly shuffled 22-card deck of famous authors, allowing participants to draw single cards, draw all 5 cards, deal face-down, reveal, redraw, reorder, attach narrative modifiers, pick random icebreakers, inspect card details, zoom full artwork, copy the discussion guide, and share the spread using the selected deck.

**Why this priority**: Enabling multi-deck selection on the Reading page with **Scrittori famosi** as the first additional deck is the core user-facing capability that unlocks variety for book club sessions while keeping **Classico** as the familiar default.

**Independent Test**: Can be fully tested in both Italian and English by opening the Reading page, confirming **Classico** / **Classic** is selected by default, switching the deck dropdown to **Scrittori famosi** / **Famous Writers**, drawing up to 5 unique writer cards, opening card details and full-artwork zoom, copying the discussion guide, and verifying all drawn cards, prompts, and guide text belong exclusively to the chosen deck.

**Acceptance Scenarios**:

1. **Given** a first-time visitor opens the **Tarot Reading** page, **When** they inspect the reading controls, **Then** a deck selector dropdown is visible with **Classico** (IT) / **Classic** (EN) selected by default alongside **Scrittori famosi** (IT) / **Famous Writers** (EN).
2. **Given** the user selects **Scrittori famosi** / **Famous Writers** from the reading deck dropdown, **When** they draw cards individually or via **Pesca Tutte** / **Draw All**, **Then** up to 5 unique famous-writer cards (drawn from the 22-card writer deck) appear on the table with Midnight Celestial & Art Nouveau styling, localized literary commentary, keywords, and book club discussion prompts.
3. **Given** the user already has 1 to 5 cards drawn from **Classico** on the table, **When** they switch the deck dropdown to **Scrittori famosi**, **Then** the table cleanly resets to an empty spread backed by the freshly shuffled 22-card **Scrittori famosi** deck (clearing any active icebreaker spotlight or open detail overlay), preserves user preferences (language, deal face-down, reduced motion), and announces the deck change politely to assistive technology.
4. **Given** the user reloads the page or opens a shared spread link created with **Scrittori famosi**, **When** the reading restores, **Then** **Scrittori famosi** is restored as the active deck with the exact saved/shared cards, modifiers, and revealed states; legacy saved sessions or shared links without a deck identifier continue restoring cleanly as **Classico**.

---

### User Story 2 - Filter Cards by Deck in the Album Gallery (Priority: P2)

On the **Album** page, collectors and facilitators can filter the displayed cards by deck using a dedicated deck filter control in the Album toolbar—choosing either **Tutti i mazzi** (**All decks**), **Classico** (**Classic**), or **Scrittori famosi** (**Famous Writers**)—and combine that deck filter seamlessly with the existing text search input (by title/author name, numeral, or literary keyword).

**Why this priority**: With multiple decks in the application, the Album must let users browse every deck together or isolate a single deck to inspect illustrations and discussion prompts without clutter.

**Independent Test**: Can be fully tested by opening the Album page, switching the deck filter between **Tutti i mazzi** (44 cards), **Classico** (22 cards), and **Scrittori famosi** (22 cards), combining a deck filter with a keyword search, inspecting a writer card in the read-only detail dialog and enlarged artwork lightbox, stepping Previous/Next within the filtered result set, and resetting filters from an empty-match state.

**Acceptance Scenarios**:

1. **Given** the user opens the **Album** page, **When** they view the Album toolbar, **Then** a deck filter control is displayed alongside the text search field and visible card counter, defaulting to **Classico** (IT) / **Classic** (EN) (showing 22 cards) while also offering **Scrittori famosi** / **Famous Writers** and **Tutti i mazzi** / **All decks**.
2. **Given** the user selects **Scrittori famosi** / **Famous Writers** in the Album deck filter, **When** the gallery updates, **Then** only the 22 cards of the **Scrittori famosi** deck are shown in canonical `0`–`XXI` order, the card counter reflects the filtered deck count, and opening any card allows Previous/Next stepping strictly within that filtered set.
3. **Given** the user selects **Classico** in the Album deck filter and types a search term matching only a famous writer (or vice versa), **When** zero cards match the combined filters, **Then** the empty-results view appears with a reset action that clears the search and restores the gallery cleanly.
4. **Given** the user selects **Tutti i mazzi** / **All decks** with an empty search query, **When** the gallery renders, **Then** all 44 cards across both decks are displayed in deterministic deck-then-numeral order and searchable by author name, card title, numeral, or literary keyword.

---

### User Story 3 - Cohesive 22-Card "Scrittori Famosi" Editorial Content & Artistic Unity (Priority: P3)

Every card in the **Scrittori famosi** deck is authored to the same editorial and visual craft standard as the **Classico** deck: 22 globally iconic writers numbered `0` through `XXI`, each with bespoke Midnight Celestial & Art Nouveau illustration matching the Classic card proportions and atmosphere, bilingual (Italian and English) titles, visual descriptions, 3–4 literary keywords, narrative commentary tailored for book club discussion, and 3–4 engaging discussion prompts—plus graceful visual fallback if any illustration asset is temporarily unavailable (for example, due to image-generation rate limiting).

**Why this priority**: Visual cohesion and rich bilingual editorial prompts are essential to making the new deck feel like a first-class edition of Bookclub Tarot rather than a placeholder expansion.

**Independent Test**: Can be fully tested by inspecting all 22 cards of **Scrittori famosi** in both Italian and English (checking completeness of titles, numerals `0`–`XXI`, keywords, literary commentary, discussion hints, and artwork dimensions/fallbacks), verifying responsive layout with zero horizontal overflow across `320px–1440px+`, and confirming zero WCAG AA accessibility violations on both Reading and Album pages.

**Acceptance Scenarios**:

1. **Given** the **Scrittori famosi** deck is loaded in either Italian or English, **When** all 22 cards (`0`–`XXI`) are inspected, **Then** every card has a unique identifier, numeral, localized title, visual description, 3–4 localized literary keywords, localized narrative interpretation, and 3–4 localized discussion prompts.
2. **Given** a card illustration is rendered on the Reading table, Album gallery, card detail dialog, or enlarged artwork lightbox, **When** the illustration loads cleanly, **Then** it maintains the 5:8 card aspect ratio and Midnight Celestial & Art Nouveau presentation without distortion; **When** an illustration asset is missing or fails to load, **Then** the card, detail view, and lightbox remain fully readable and interactive with a graceful visual fallback and zero broken layout.
3. **Given** a user interacts with the Reading deck selector dropdown or Album deck filter on desktop, tablet, or compact mobile (`320px–1440px+`) via mouse, touch, or keyboard, **When** changing decks or filtering, **Then** controls meet `>= 44×44 px` mobile touch targets, introduce zero horizontal overflow, hide cleanly during Presentation Mode (for the Reading selector), and produce zero WCAG AA accessibility violations.

---

### Edge Cases

- **Selecting the already-active deck in the Reading dropdown**: Re-selecting the currently active deck must be a no-op and must NOT clear or reset cards already drawn on the table.
- **Switching decks while a card detail dialog, artwork lightbox, or icebreaker spotlight is active**: Switching decks must cleanly dismiss any active deck-bound spotlight or overlay so stale cards from the previous deck never remain displayed.
- **Switching decks in Reading vs. filtering decks in Album**: Changing the Album deck filter is a read-only gallery filter and MUST NOT modify or reset the active Reading table's selected deck or drawn cards; switching back to Reading preserves the active reading intact.
- **Presentation Mode**: Entering Presentation Mode on the Reading page hides the deck selector dropdown along with the rest of the reading command bar; exiting restores it with the active deck still selected.
- **Legacy stored sessions & legacy shared links**: Saved browser sessions or incoming shared links created before multi-deck support (containing bare numeric Classic card tokens or unprefixed legacy Classic card IDs without a deck identifier) must automatically resolve to the corresponding deck-prefixed **Classico** card identifiers without warnings or data loss; shared links referencing unknown prefixes/deck identifiers or invalid card codes must recover gracefully with an invalid-link notice.
- **Image generation rate limits (`429`)**: If generating any of the 23 **Scrittori famosi** illustrations (22 card fronts + 1 deck-specific card back) encounters upstream rate limiting (`429`), the missing images must not break the application (cards and deck back degrade gracefully with styled fallback framing), and every missing image must be explicitly tracked and reported to the user at completion so they can supply the remaining files.
- **Redrawing cards when pool runs low**: Redrawing cards repeatedly in **Scrittori famosi** must recycle only discarded cards from **Scrittori famosi**, never leaking cards from **Classico**.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST support an extensible catalog of multiple 22-card tarot decks, shipping initially with two complete decks: **Classico** (IT) / **Classic** (EN) as the default deck, and **Scrittori famosi** (IT) / **Famous Writers** (EN).
- **FR-002**: The **Scrittori famosi** deck MUST contain exactly 22 distinct famous-writer cards numbered `0` through `XXI`, each with a globally unique deck-prefixed identifier and complete Italian and English content: localized title, visual description, 3–4 literary keywords, narrative interpretation, and 3–4 book club discussion prompts.
- **FR-003**: Every deck MUST store its 22 card front illustrations and its own dedicated card back illustration inside a dedicated per-deck asset subfolder (e.g., separate folders for `classic` and `writers`, extensible to future decks). Every card front and the dedicated card back in **Scrittori famosi** MUST be rendered in the same Midnight Celestial & Art Nouveau visual style and 5:8 proportions as the **Classico** deck (produced via Nano Banana 3 during asset generation), while preserving graceful visual fallback if any image asset is temporarily missing or fails to load.
- **FR-004**: If upstream rate limits (`429`) prevent generating all 23 illustrations (22 card fronts + 1 deck-specific card back) during delivery, any missing **Scrittori famosi** images MUST be explicitly itemized and reported to the user (with card numeral or back label, author/asset name, and expected asset path) so the user can add them without code changes.
- **FR-005**: The **Tarot Reading** page MUST provide an accessible, localized dropdown menu in the reading controls bar allowing the user to select the active deck, defaulting to **Classico** / **Classic** and hidden when Presentation Mode is active.
- **FR-006**: Selecting a different deck in the **Tarot Reading** dropdown MUST switch the active deck, clear any cards and icebreaker spotlight from the previous deck, shuffle the full 22-card pool of the newly selected deck, preserve user preferences (language, deal face-down, reduced motion), and emit a polite localized screen-reader announcement. Re-selecting the already-active deck MUST leave the current spread untouched.
- **FR-007**: All reading features—single-card draw, Draw All, deal face-down, reveal one/all, redraw, reorder, narrative modifiers, card detail inspection, full-artwork zoom, random icebreaker (table and card), copy discussion guide, session persistence across reload, and shareable spread links—MUST operate accurately on whichever deck is currently active without ever mixing cards across decks.
- **FR-008**: Every card MUST have a globally unique, deck-prefixed internal identifier (instead of numeric-only identification) so cards from different decks never collide in state, Album browsing, or shareable links. Persisted reading sessions and shareable spread links MUST encode deck-aware unique card identification so reloads and shared links restore the exact deck and cards without collision, while maintaining 100% backward compatibility with pre-existing **Classico** stored sessions and legacy shared links.
- **FR-009**: The **Album** page MUST provide an accessible, localized deck filter control in the Album toolbar defaulting to **Classico** (IT) / **Classic** (EN), while allowing users to switch to any other individual deck (**Scrittori famosi** / **Famous Writers**) or view **Tutti i mazzi** (IT) / **All decks** (EN).
- **FR-010**: The **Album** deck filter MUST compose cleanly with the existing text search query (filtering by title/author name, numeral, or literary keyword), update the visible card count accurately, bound detail/lightbox Previous/Next navigation strictly to the currently filtered cards, and keep the active Reading table's selected deck and drawn cards completely unaffected.
- **FR-011**: The Reading deck dropdown, Album deck filter, and all new deck UI elements MUST be fully bilingual (IT/EN), keyboard-operable, WCAG AA contrast compliant, maintain `>= 44×44 px` touch targets on mobile viewports, and introduce zero horizontal overflow across viewports from `320px` to `1440px+`.

### Key Entities

- **Deck Definition**: A named, selectable 22-card collection available for readings and browsing in the Album. Key attributes: unique deck identifier and short prefix (e.g., `classic`, `writers`), dedicated artwork subfolder name, deck-specific card back illustration asset reference and localized alt text, localized display name (IT/EN), localized short description (IT/EN), canonical display order, and its ordered list of 22 cards.
- **Tarot Card (Deck Member)**: A single card belonging to a specific deck. Key attributes: deck association, globally unique deck-prefixed card identifier, arcana index (`0`–`21`), Roman numeral (`0`–`XXI`), deck-scoped illustration asset reference, accent color theme, localized title, localized visual description, localized literary keywords (3–4), localized narrative interpretation, and localized book club discussion hints (3–4).
- **Reading Session**: The active reading table state, extended with the currently selected deck identifier so all drawn slots, remaining pool, discarded pool, persisted session state, and shareable URLs stay bound to that deck.
- **Album Filter State**: The read-only gallery query state combining the selected deck filter (`all` or a specific deck identifier) with the free-text search query.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of reading sessions default to the **Classico** / **Classic** deck on first load, and users can switch to **Scrittori famosi** / **Famous Writers** via the Reading dropdown and draw a complete 5-card unique spread in under 10 seconds with zero cross-deck card leakage.
- **SC-002**: The **Scrittori famosi** deck delivers 22 distinct writer cards (`0`–`XXI`), 100% populated with bilingual (IT & EN) titles, visual descriptions, 3–4 keywords, narrative interpretations, and 3–4 discussion prompts, plus a dedicated deck-specific card back inside its subfolder, with 100% of generated illustrations matching the 5:8 Midnight Celestial & Art Nouveau presentation (and any `429`-blocked assets explicitly listed for user follow-up while degrading gracefully).
- **SC-003**: On the **Album** page, the deck filter defaults to **Classico** / **Classic** (22 cards) and switches cleanly to **Scrittori famosi** / **Famous Writers** (22 cards) or **Tutti i mazzi** / **All decks** (44 cards), accurately combining with text search and scoping modal/lightbox stepping in 100% of filter combinations without altering the active Reading session.
- **SC-004**: 100% of existing **Classico** persisted sessions and legacy shareable URLs restore without error as **Classico**, while new **Scrittori famosi** sessions and shareable URLs round-trip with 100% deck and card fidelity.
- **SC-005**: All new Reading and Album deck controls pass automated accessibility checks with 0 WCAG AA violations, maintain `>= 44×44 px` touch targets on mobile viewports, and cause 0 horizontal overflow across viewports from `320px` to `1440px+`.

## Assumptions

- The two initial decks are **Classico** (`Classic` in English) and **Scrittori famosi** (`Famous Writers` in English), structured via a shared deck registry so adding further decks in the future requires only registering a new 22-card deck definition and its illustrations.
- The 22 writers in **Scrittori famosi** are curated from globally recognizable Italian and international literary authors (spanning diverse eras, traditions, and voices) meaningfully paired with numerals `0` through `XXI`.
- Switching the deck dropdown on the **Tarot Reading** page to a different deck intentionally resets the active table spread to a fresh shuffled reading for the newly chosen deck (rather than mixing cards from two decks on one table), while keeping language, deal face-down, and reduced-motion preferences unchanged.
- The **Album** deck filter defaults to **Classico** (**Classic**), matching the Reading page default (22 cards), while also providing one-click filtering to **Scrittori famosi** (**Famous Writers**) or **Tutti i mazzi** (**All decks**); resetting from a zero-match empty state clears the search query so the selected deck's cards reappear cleanly.
- Each deck stores its own 22 front illustrations and 1 dedicated card back image inside its per-deck subfolder (`classic/`, `writers/`, etc.) so switching decks on the Reading page updates both the tabletop deck stack and face-down cards to that deck's back artwork.
- Artwork generation for the 23 **Scrittori famosi** images (22 card fronts + 1 dedicated card back) uses Nano Banana 3 during implementation; if rate limiting (`429`) interrupts generation of some assets, the implementation still ships cleanly with graceful image fallback and reports the exact list of missing image filenames/prompts to the user at completion.
