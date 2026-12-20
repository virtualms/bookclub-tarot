# Feature Specification: Bookclub Tarot Discussion App

**Feature Branch**: `001-bookclub-tarot-draw`

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "Build a tarot app in which the user can draw up to 5 cards. Tarot are used as a baseline for book discussion in a book club. Tarot must have wonderful design and must have a description once clicked. THe description contains some hints to have a book discussion."

## Clarifications

### Session 2026-12-20

- Q: When cards are drawn onto the table, how should revealing the card artwork and opening its book discussion description work? → A: Cards flip face-up automatically when drawn; clicking any revealed card opens its description and book discussion hints.
- Q: Which visual aesthetic direction should define the tarot deck, card illustrations, and reading table? → A: Midnight Celestial & Art Nouveau (deep midnight navy/velvet reading table, burnished gold filigree borders, ivory text, and jewel-toned symbolic illustrations).
- Q: Should drawn cards always appear upright, or should cards also be able to appear reversed (upside down) with alternative book discussion hints? → A: Upright only — every card appears right-side up, with both uplifting and tension/shadow angles woven into its discussion hints.
- Q: Should a drawn reading survive an accidental page reload or let users copy or share the reading's book discussion hints with their club? → A: Reload-safe + copy discussion guide — preserve the active spread across browser reloads and offer a one-click action to copy the drawn cards and discussion hints as formatted text.
- Q: Which language should the app interface, card titles, literary descriptions, and book discussion hints use? → A: Bilingual (Italian and English), with Italian as the default priority language and an accessible language switcher on the reading table.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Draw Up to 5 Tarot Cards for a Reading (Priority: P1)

A book club host or member opens the app to kick off a book discussion. They see an
atmospheric tarot reading table with a face-down deck and draw between 1 and 5 unique
cards into their reading spread. Each drawn card flips to reveal distinctive, richly
illustrated tarot artwork, its traditional numeral, and its card title. Once 5 cards
have been drawn, the app clearly indicates that the spread is full and prevents
drawing additional cards until a new reading is started.

**Why this priority**: Drawing up to 5 unique, beautifully presented tarot cards is
the core ritual that initiates every book club discussion session.

**Independent Test**: Can be fully tested by opening the app, drawing cards one by one
from 0 up to 5, verifying every drawn card is unique and visually revealed, and
confirming a 6th draw is prevented with clear visual feedback.

**Acceptance Scenarios**:

1. **Given** a user opens the app for a new session, **When** the reading table loads,
   **Then** the spread starts empty with a clear invitation to draw a card (showing 0
   of 5 cards drawn) and a visually styled tarot deck ready for interaction.
2. **Given** fewer than 5 cards have been drawn, **When** the user triggers a card
   draw, **Then** a card not yet in the current spread is randomly selected from the
   deck, added to the spread, and smoothly revealed with its custom illustration,
   numeral, and title, while the drawn count updates accordingly.
3. **Given** a user draws 5 cards in one reading, **When** all 5 cards are on the
   table, **Then** all 5 cards are distinct (no duplicates) and arranged cleanly on the
   reading table.
4. **Given** 5 cards have already been drawn, **When** the user attempts to draw
   another card, **Then** drawing is disabled with a clear status indicator showing
   that the 5-card maximum has been reached and offering the option to start a new
   reading.

---

### User Story 2 - Inspect Card Description & Book Discussion Hints (Priority: P1)

After drawing one or more cards, a user clicks or activates any revealed card to open
its detailed description. The description view highlights the card's artwork, title,
and thematic keywords, explains how the card's archetype relates to literature and
storytelling, and presents concrete book-club discussion hints (open-ended prompts and
conversation angles) that members can apply directly to the book they are reading. From
the detail view, the user can seamlessly step to other drawn cards in the spread or
dismiss the view to return to the full table.

**Why this priority**: The card descriptions and book-discussion hints are what turn a
tarot draw into a meaningful baseline for book club conversation.

**Independent Test**: Can be fully tested by drawing at least two cards, clicking each
card to confirm a rich detail view opens with card-specific literary interpretation and
multiple book discussion hints, stepping between drawn cards, and closing the view
without altering the spread.

**Acceptance Scenarios**:

1. **Given** at least one card has been drawn and revealed, **When** the user clicks or
   activates a card, **Then** a dedicated card detail view opens displaying that card's
   large artwork, numeral, title, thematic keywords, literary description, and at least
   3 actionable book discussion hints.
2. **Given** the card detail view is open during a multi-card spread, **When** the user
   uses the next/previous navigation controls or selects another card, **Then** the
   detail view updates to show the newly selected drawn card's description and hints
   without losing or reshuffling the spread.
3. **Given** the card detail view is open, **When** the user clicks the close control,
   clicks outside the detail surface, or presses the Escape key, **Then** the detail
   view closes cleanly and returns focus to the triggering card on the reading table.
4. **Given** multiple distinct cards are drawn, **When** the user inspects each card,
   **Then** every card presents unique literary commentary and book discussion hints
   tailored to its specific archetype rather than generic placeholder text.

---

### User Story 3 - Start a New Reading & Choose Spread Size (Priority: P2)

During a book club meeting, members may want a quick 1-card warm-up question, a 3-card
story arc spread, or a full 5-card deep dive—and they may want to clear the table and
draw a fresh set of cards for a second round or another book. Users can either draw
cards individually up to 5 or choose a preset spread size (1 to 5 cards) to deal in
one step, and they can reset and reshuffle the deck at any time to begin a new reading.

**Why this priority**: Supporting quick spread selection and clean resets makes the app
effortless to facilitate across multiple rounds in a live book club session.

**Independent Test**: Can be fully tested by selecting a 3-card spread to deal 3 unique
cards, drawing 2 more cards up to the 5-card limit, and then resetting to confirm the
table clears and a new reshuffled spread can be drawn.

**Acceptance Scenarios**:

1. **Given** the table is empty (0 cards drawn), **When** the user selects a quick
   spread size between 1 and 5 cards (for example, 3 cards) and deals, **Then** exactly
   that number of unique cards is drawn and revealed on the table, and if fewer than 5
   were dealt the user may still draw additional cards one by one up to 5.
2. **Given** at least one card is on the table, **When** the user triggers "New
   Reading" (or "Reset & Reshuffle"), **Then** all drawn cards are cleared, the full
   deck is reshuffled, the drawn count resets to 0 of 5, and any open card detail view
   is closed.
3. **Given** a user completes a reading and starts a new reading, **When** they draw
   cards again, **Then** previously drawn cards are eligible to appear again in a
   freshly randomized order.
4. **Given** a user has drawn 1 to 5 cards, **When** they reload the page without
   starting a new reading, **Then** their exact drawn cards and slot order remain
   intact on the reading table.
5. **Given** at least one card is drawn, **When** the user activates "Copy Discussion
   Guide", **Then** the drawn cards' position lenses, titles, literary descriptions,
   and book discussion hints are copied as clean formatted text with visible
   confirmation feedback.

---

### User Story 4 - Wonderful Visual Craft, Responsive Layout & Accessibility (Priority: P2)

A book club member uses the app on a laptop shared with the group, on a tablet passed
around a table, or on a personal phone. Across every screen size, the tarot deck,
revealed cards, and discussion detail views present a cohesive, evocative visual
identity—refined typography, atmospheric palette, ornate borders, crisp illustrations,
and graceful card-flip motion—while remaining readable, legible, keyboard-operable, and
accessible to all participants.

**Why this priority**: Wonderful graphic design and frictionless UX are explicit user
requirements and central to the delight of a book-club tarot experience.

**Independent Test**: Can be fully tested by inspecting the full 0-to-5 card draw and
detail view journey on mobile, tablet, and desktop viewport sizes, testing keyboard-only
navigation and reduced-motion mode, and verifying visual polish, legibility, and
contrast.

**Acceptance Scenarios**:

1. **Given** a user views a 5-card spread on desktop, tablet, or mobile screens,
   **When** all 5 cards are revealed, **Then** every card displays crisp, undistorted
   artwork and legible titles with no overlapping, clipped, or horizontally overflowing
   layout.
2. **Given** a user navigates solely with a keyboard, **When** they move through the
   deck draw control, spread controls, revealed cards, and card detail view, **Then**
   every interactive element is reachable in logical order with a clearly visible focus
   indicator and can be activated via keyboard.
3. **Given** a user has enabled system reduced-motion accessibility preferences,
   **When** cards are drawn, revealed, or inspected, **Then** decorative flip and
   entrance animations are simplified or suppressed so transitions remain comfortable
   and immediate without losing functional clarity.
4. **Given** any card or detail view is displayed, **When** text and interactive
   controls are inspected against their backgrounds, **Then** all foreground text and
   controls meet WCAG AA readability contrast standards.
5. **Given** a user opens the app for the first time, **When** the reading table loads,
   **Then** all UI labels, spread position lenses, card titles, literary descriptions,
   and book discussion hints default to Italian; **When** the user toggles the language
   switcher to English (or back to Italian), **Then** the interface, currently drawn
   cards, open card detail view, and copied discussion guide immediately reflect the
   selected language without resetting or altering the spread.

---

### Edge Cases

- **Rapid repeated draw clicks**: If a user clicks the draw control rapidly while a
  card is animating onto the table, the app MUST NOT draw duplicate cards or exceed the
  5-card maximum.
- **Inspecting a card mid-reading**: Clicking a revealed card when fewer than 5 cards
  have been drawn (e.g., 2 of 5) MUST preserve the current spread state so the user can
  close the description and continue drawing cards 3 through 5.
- **Clicking an unrevealed/animating card**: Clicking a card while its reveal
  animation is still in progress MUST open that card's complete detail view cleanly
  without showing a blank, duplicate, or partially rendered state.
- **Long discussion hints on small screens**: When a card's literary description and
  discussion hints exceed the viewport height on mobile devices, the detail view MUST
  scroll smoothly inside the overlay while keeping the close action easily accessible.
- **Quick-deal presets while cards are already drawn**: Quick-deal spread presets
  (1 to 5 cards) are available only on an empty table (0 cards drawn); once at least
  one card is on the table, users draw remaining cards incrementally up to 5 or
  explicitly choose New Reading to clear the table, preventing accidental loss of an
  in-progress spread.
- **Empty deck exhaustion**: Because a single reading draws at most 5 cards from a
  complete 22-card Major Arcana deck, normal play cannot exhaust the deck; resetting
  MUST always restore all 22 cards before shuffling.
- **Unavailable or corrupted saved reading**: If previously saved spread state is
  missing, unreadable, or invalid on page load, the app MUST recover silently to a
  clean empty reading table (0 of 5 cards) without crashing or showing an error wall.
- **Clipboard access blocked**: If copying the discussion guide to the device clipboard
  is blocked by device or browser permissions, the app MUST inform the user clearly and
  provide a selectable text fallback so the discussion guide can still be copied
  manually.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The app MUST provide a complete curated deck of 22 distinct upright-only
  Major Arcana tarot cards (0 – The Fool through XXI – The World), each with a unique
  identifier, numeral, title, custom visual artwork, thematic keywords, literary
  interpretation, and book discussion hints that encompass both uplifting and
  tension/shadow narrative angles.
- **FR-002**: Users MUST be able to draw cards randomly without replacement into a
  reading spread, up to a strict maximum of 5 cards per reading.
- **FR-003**: The app MUST display the current drawn count relative to the 5-card limit
  (e.g., "2 of 5 cards drawn") and clearly indicate when the maximum of 5 cards has
  been reached, preventing a 6th card from being drawn.
- **FR-004**: Users MUST be able to draw cards incrementally one at a time up to 5
  cards, and MUST also be able to choose a quick spread count (1 to 5 cards) from an
  empty table to deal multiple cards in a single action.
- **FR-005**: Each drawn card MUST display a distinct visual card back on the deck
  and automatically flip face-up upon draw to reveal a richly designed card face
  featuring custom, cohesive tarot artwork, numeral, title, and a clear visual
  affordance indicating that a single click or keyboard activation opens its full
  description.
- **FR-006**: Clicking or keyboard-activating any revealed card MUST open a dedicated
  card detail view displaying the card's artwork, numeral, title, thematic keywords,
  literary description, and at least 3 distinct, open-ended book discussion hints
  tailored to that card's archetype.
- **FR-007**: While the card detail view is open, users MUST be able to dismiss it
  (via close button, backdrop click, or Escape key) and, when multiple cards are drawn,
  navigate directly to the previous or next drawn card in the spread.
- **FR-008**: Every card slot in the spread MUST start cleanly numbered (`1` through `5`)
  without forcing a narrative lens by default; users MUST be able to optionally attach,
  change, randomize, or clear a localized book-club narrative modifier per drawn card—in
  Italian (`Ambientazione e Atmosfera`, `Personaggio e Motivazione`, `Punto di Svolta`,
  `Tensione Nascosta`, `Risonanza ed Eredità`) and in English (`Setting & Atmosphere`,
  `Character & Motivation`, `Turning Point`, `Hidden Tension`, `Resonance & Legacy`)—both
  on the reading table and inside the card detail view.
- **FR-009**: Users MUST be able to reset the reading table at any time via a clear
  "New Reading" / "Reshuffle" action that clears all drawn cards, closes any open
  detail view, and restores and reshuffles the full 22-card deck.
- **FR-010**: The visual design MUST follow a **Midnight Celestial & Art Nouveau**
  aesthetic—deep midnight navy/velvet reading table, burnished gold filigree borders,
  warm ivory typography, refined display and body type pairing, jewel-toned symbolic
  tarot illustrations, and smooth reveal/hover transitions—with zero generic or
  unstyled defaults.
- **FR-011**: The interface MUST be responsive across mobile, tablet, and desktop
  viewports with zero clipped text, distorted card aspect ratios, or unintended
  horizontal scrolling.
- **FR-012**: All interactive flows (drawing cards, choosing spread size, inspecting
  card descriptions, navigating between drawn cards, switching language, copying the
  discussion guide, and starting a new reading) MUST be fully accessible via keyboard,
  expose meaningful screen-reader labels, maintain WCAG AA text and control contrast,
  and respect system reduced-motion preferences.
- **FR-013**: The app MUST preserve the active reading spread (drawn cards and their
  slot order) locally across page reloads in the same browser until the user starts a
  new reading, and recover cleanly to an empty table if stored state is invalid or
  unavailable.
- **FR-014**: Whenever at least one card is drawn, the app MUST provide a one-click
  "Copy Discussion Guide" action (localized in the active language) that copies all
  drawn cards in order—including any optionally attached narrative modifier, numeral,
  title, literary description, and book discussion hints—as clean formatted text in the
  active language, with visible confirmation feedback and a clear fallback if clipboard
  access fails.
- **FR-015**: The app MUST support bilingual Italian and English content across all UI
  labels, spread position lenses, card titles, thematic keywords, literary
  descriptions, book discussion hints, and copied discussion guides, defaulting to
  Italian on first visit, providing an accessible language switcher on the reading
  table that updates the active reading without resetting drawn cards, and remembering
  the selected language locally across reloads.

### Key Entities *(include if feature involves data)*

- **Tarot Card**: Represents one archetype in the book-club tarot deck. Attributes:
  unique identifier, Roman numeral (`0` through `XXI`), visual artwork, and localized
  text in both Italian (default) and English for title (e.g., "L'Eremita" / "The
  Hermit"), accessible visual description, thematic keywords (3–4 literary themes),
  literary description (how the archetype connects to story, character, or theme), and
  book discussion hints (3–5 concrete open-ended prompts for book club conversation).
- **Reading Spread**: Represents the active user session's table state. Attributes:
  ordered list of drawn cards (0 to 5 unique Tarot Cards), position metadata for each
  slot (1 through 5), currently selected card for inspection (optional), active
  language preference (Italian by default, or English), and remaining shuffled deck
  pool.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: First-time users can open the app, draw a 3-to-5 card spread, and open a
  card's book discussion hints in under 20 seconds without external instructions.
- **SC-002**: 100% of the 22 cards in the deck feature unique, non-placeholder custom
  tarot artwork, plus a distinct literary description and at least 3 tailored book
  discussion hints in both Italian (default) and English.
- **SC-003**: Across 1,000 simulated 5-card readings, 0 readings contain duplicate
  cards, 0 readings exceed 5 cards, and all 22 cards appear within expected random
  distribution.
- **SC-004**: Card reveal and card detail inspection respond visibly within 150
  milliseconds of user input, with smooth transitions and zero jarring layout shifts.
- **SC-005**: 100% of core user journeys (drawing 1–5 cards, opening and navigating
  card descriptions, and starting a new reading) pass automated accessibility checks
  (WCAG AA contrast, full keyboard operability, screen-reader labels, and reduced-motion
  compliance) across both mobile and desktop viewports.

## Assumptions

- **Deck Scope**: The initial release uses the 22 Major Arcana cards (0 – The Fool
  through XXI – The World), as their iconic narrative archetypes provide the richest
  literary discussion prompts while enabling high-craft, distinctive visual artwork for
  every single card.
- **Card Orientation**: Cards are drawn upright only; each card's literary description
  and discussion hints naturally encompass both constructive and tension/shadow angles
  so book club members do not need prior tarot expertise to interpret a card.
- **Session Model**: The app operates as an immediate, zero-login reading experience
  with no user accounts, sign-in, or remote storage required; the active spread and
  selected language are kept locally in the browser for reload safety.
- **Language**: The app launches in Italian by default with full Italian and English
  bilingual support across all UI labels, spread position lenses, and all 22 cards'
  literary content; additional languages beyond Italian and English are out of scope
  for v1.
- **Single-Screen Group Use**: The app is designed to work equally well for a single
  reader preparing questions or a book club group viewing one shared screen together;
  real-time multi-device synchronization is out of scope for v1.
