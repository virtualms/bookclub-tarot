# Feature Specification: Selectable "Tutti" (All Decks) Option for Multi-Deck Draws

**Feature Branch**: `013-all-decks-draw`

**Created**: 2026-12-23

**Status**: Draft

**Input**: User description: "Voglio sia possibile selezionare \"Tutti\" fra i mazzi, l'opzione fa pescare carte da tutti i mazzi"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Select "Tutti" / "All" in the Reading Deck Selector to Draw Across All Decks (Priority: P1)

Participants on the **Tarot Reading** page can select **"Tutti"** (Italian) / **"All"** (English) from the deck selector dropdown in the reading controls bar alongside individual decks (**Classico** / **Classic**, **Scrittori famosi** / **Famous Writers**, and any future decks). Choosing **"Tutti"** / **"All"** prepares a freshly shuffled combined pool containing every card from all available decks so participants can draw single cards, use **Pesca Tutte** / **Draw All**, and redraw cards—producing spreads that freely mix cards from different decks with zero duplicates.

**Why this priority**: Enabling users to select **"Tutti"** / **"All"** and draw cards from the combined pool of every deck is the core value of this feature, immediately unlocking cross-deck literary combinations during book club sessions.

**Independent Test**: Can be fully tested in both Italian and English by opening the **Tarot Reading** page, confirming **Classico** / **Classic** remains the default selection while **"Tutti"** / **"All"** is present in the deck dropdown, selecting **"Tutti"** / **"All"**, drawing cards individually and via **Pesca Tutte** / **Draw All** across multiple readings, redrawing cards, and verifying that cards from all available decks are drawn uniformly without duplicates and render their complete localized content and artwork.

**Acceptance Scenarios**:

1. **Given** a first-time visitor opens the **Tarot Reading** page in Italian or English, **When** they inspect the deck selector dropdown in the reading controls bar, **Then** **Classico** (IT) / **Classic** (EN) is selected by default and **"Tutti"** (IT) / **"All"** (EN) is available as a selectable option alongside all individual decks.
2. **Given** the user selects **"Tutti"** / **"All"** in the reading deck dropdown, **When** they draw cards individually (via the tabletop deck stack or empty slots) or click **Pesca Tutte** / **Draw All**, **Then** up to 5 unique cards are drawn at random from the combined pool of all available decks—allowing cards from different decks to appear side by side in the same spread, each displaying its own numeral, localized title, illustration, literary commentary, keywords, and discussion prompts.
3. **Given** the user already has 1 to 5 cards drawn on the table from an individual deck (such as **Classico**), **When** they switch the deck selector to **"Tutti"** / **"All"** (or switch from **"Tutti"** / **"All"** back to an individual deck), **Then** the table cleanly resets to an empty spread backed by the freshly shuffled target pool, dismisses any active icebreaker spotlight or open card overlay, preserves user preferences (language, deal face-down, reduced motion), shows deck-shuffle feedback, and announces the change politely to assistive technology.
4. **Given** the user has drawn cards while **"Tutti"** / **"All"** is active, **When** they redraw any revealed card, **Then** the replacement card is drawn from the remaining combined pool across all decks—never duplicating a card already on the table or immediately repeating the replaced card—and recycles discarded cards across all decks if the combined pool is exhausted.

---

### User Story 2 - Persist, Share & Export Mixed-Deck Readings (Priority: P2)

Readings performed with **"Tutti"** / **"All"** selected behave as first-class sessions across page reloads, shareable spread links, and discussion guide exports. Reloading the page restores **"Tutti"** / **"All"** and the exact drawn cards; sharing a spread with cards from multiple decks produces a link that recipients can open cleanly without error; and copying the **Discussion Guide** includes every revealed card on the table regardless of which deck it belongs to.

**Why this priority**: Book club hosts frequently prepare readings ahead of time, refresh tabs, share spreads with remote members, and paste discussion guides into group chats—losing mixed-deck state or breaking shared links would severely undermine the usability of **"Tutti"** mode.

**Independent Test**: Can be fully tested by selecting **"Tutti"** / **"All"**, drawing a mixed-deck spread containing cards from multiple decks with narrative modifiers and mixed revealed/concealed states, reloading the page to confirm exact restoration, generating and opening a shareable link to confirm clean mixed-deck restoration with zero warnings, verifying legacy single-deck links still restore cleanly, and copying the **Discussion Guide** to confirm all revealed cards from every deck appear properly formatted.

**Acceptance Scenarios**:

1. **Given** the user has **"Tutti"** / **"All"** selected on the **Tarot Reading** page (with 0 cards or 1 to 5 drawn cards from one or multiple decks, optionally with modifiers and concealed cards), **When** they reload the page, **Then** **"Tutti"** / **"All"** is restored as the active deck selection with the exact drawn cards, order, modifiers, revealed states, and preferences intact.
2. **Given** a spread on the table contains cards from multiple decks (e.g., **Classico** and **Scrittori famosi**), **When** the user copies the shareable spread link and another participant opens it, **Then** the app restores **"Tutti"** / **"All"** as the active deck selection with all shared cards, order, modifiers, and revealed/concealed states faithfully restored and zero invalid-link warnings.
3. **Given** a user opens an existing single-deck shareable link (from **Classico** or **Scrittori famosi**) or a legacy pre-multi-deck link, **When** the link loads, **Then** it continues restoring cleanly as the corresponding single deck with 100% backward compatibility.
4. **Given** a spread with **"Tutti"** / **"All"** selected has 1 to 5 revealed cards drawn from multiple decks, **When** the user copies the **Discussion Guide**, **Then** the exported guide clearly indicates the **"Tutti"** / **"All"** selection in its header and includes the complete formatted entry (numeral, title, optional modifier, keywords, narrative commentary, and discussion prompts) for every revealed card regardless of source deck.

---

### User Story 3 - Cohesive Visual Craft, Table Interactions & Accessibility in Mixed-Deck Mode (Priority: P3)

Every visual surface and interactive reading capability—tabletop deck stack presentation, face-down card dealing and revealing, card reordering, card detail dialog stepping, full-artwork lightbox zoom, random icebreakers, Presentation Mode, Album independence, and responsive accessibility—works seamlessly when **"Tutti"** / **"All"** is selected.

**Why this priority**: Ensuring visual polish, complete feature parity across mixed-deck spreads, and strict accessibility compliance keeps the experience cohesive and inclusive on every device.

**Independent Test**: Can be fully tested by switching to **"Tutti"** / **"All"**, enabling **Pesca coperte** / **Deal face-down**, dealing and revealing mixed-deck cards, reordering slots, opening the card detail dialog and stepping Previous/Next across cards from different decks, zooming artwork, picking table and card icebreakers, toggling Presentation Mode, switching to the **Album** and changing its deck filter before returning to **Tarot Reading**, and running responsive (`320px–1440px+`) and WCAG AA accessibility checks.

**Acceptance Scenarios**:

1. **Given** **"Tutti"** / **"All"** is selected, **When** the user views the tabletop deck stack and deals cards face-down, **Then** the tabletop deck stack displays a cohesive celestial presentation representing the combined deck with a clear localized accessible label, each dealt face-down card displays its own deck's card back artwork cleanly (with graceful fallback if an image is unavailable), and revealing individual cards or using **Rivela tutte** / **Reveal All** flips them cleanly to their fronts.
2. **Given** a mixed-deck spread is on the table, **When** the user reorders cards, attaches or randomizes narrative modifiers, opens the Card Detail dialog, steps Previous/Next across cards from different decks, zooms full artwork, triggers **Spunto casuale** / **Random Icebreaker** (table or card), or enters/exits Presentation Mode, **Then** every interaction works accurately without glitches, and Presentation Mode hides the deck selector while cleanly showcasing the mixed-deck spread.
3. **Given** **"Tutti"** / **"All"** is active on the **Tarot Reading** page with drawn cards, **When** the user navigates to the **Album** page, changes the Album deck filter, and returns to **Tarot Reading**, **Then** the active **"Tutti"** / **"All"** reading selection and drawn cards remain completely untouched.
4. **Given** a user interacts with the deck selector and mixed-deck reading across desktop, tablet, and compact mobile viewports (`320px–1440px+`) via mouse, touch, or keyboard, **When** selecting **"Tutti"** / **"All"** and operating the table, **Then** controls maintain `>= 44×44 px` mobile touch targets, cause zero horizontal overflow, honor reduced-motion settings, and produce zero WCAG AA accessibility violations.

---

### Edge Cases

- **Re-selecting "Tutti" / "All" while already active**: Selecting **"Tutti"** / **"All"** when it is already the active choice must be a no-op and must NOT clear, reset, or reshuffle cards already drawn on the table.
- **Random draw in "Tutti" mode happens to pick cards from only one deck**: If the user selects **"Tutti"** / **"All"** and the currently drawn cards happen by chance to come from a single deck (for instance, 1 card drawn so far or 5 cards that all happen to be from **Classico**), the active deck selection MUST stay **"Tutti"** / **"All"** across subsequent draws, redraws, and page reloads—never silently collapsing to a single deck.
- **Sharing a "Tutti" spread whose drawn cards happen to belong to a single deck**: Sharing a spread while **"Tutti"** / **"All"** is selected and opening that link MUST restore the drawn cards cleanly without error; mixed-deck links always restore with **"Tutti"** / **"All"** active, and links shared from **"Tutti"** mode preserve **"Tutti"** as the active selection when opened without breaking backward compatibility for existing single-deck links.
- **Partially invalid or malformed mixed-deck shared links**: If an incoming shared link contains valid cards from multiple decks alongside an invalid card entry or unknown deck reference, the valid cards must recover cleanly under **"Tutti"** / **"All"** with the standard invalid-link notice; if zero valid cards can be recovered, the app must fall back safely with the invalid-link notice.
- **Exhausting the combined pool through repeated redraws**: Redrawing cards repeatedly in **"Tutti"** / **"All"** mode must recycle discarded cards from across all available decks (excluding cards currently on the table and the just-replaced card) so redrawing never stalls or introduces duplicates.
- **Switching decks while a modal, lightbox, or icebreaker spotlight is open**: Switching to or from **"Tutti"** / **"All"** must dismiss any open card detail overlay, artwork zoom, or icebreaker spotlight so stale cards from the previous selection never remain visible.
- **Extensibility as new decks are added**: When additional decks are added to the application catalog in the future, selecting **"Tutti"** / **"All"** must automatically include all cards from those new decks in its combined draw and recycle pool without altering the user workflow.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The **Tarot Reading** deck selector dropdown MUST include a localized **"Tutti"** (IT) / **"All"** (EN) option alongside all individual decks in the catalog, while keeping **Classico** (IT) / **Classic** (EN) as the default selection on first load.
- **FR-002**: When **"Tutti"** / **"All"** is selected, the reading draw pool MUST dynamically combine all cards from every available deck in the catalog and draw cards uniformly at random without duplicates up to the 5-card spread limit.
- **FR-003**: Switching the **Tarot Reading** deck selector from an individual deck to **"Tutti"** / **"All"** (or from **"Tutti"** / **"All"** to an individual deck) MUST clear any drawn cards and active icebreaker spotlight, close any open card overlay, shuffle the newly selected pool, preserve user preferences (language, deal face-down, reduced motion), provide visual shuffle feedback, and emit a polite localized screen-reader announcement. Re-selecting **"Tutti"** / **"All"** while it is already active MUST leave the current spread untouched.
- **FR-004**: Redrawing a revealed card while **"Tutti"** / **"All"** is active MUST replace it with a card drawn from the remaining combined multi-deck pool (never duplicating any card currently on the table or immediately repeating the replaced card), recycling discarded cards across all decks when the remaining pool is empty.
- **FR-005**: All reading interactions—single-card draw, **Pesca Tutte** / **Draw All**, **Pesca coperte** / **Deal face-down**, reveal one/all, redraw, reorder, narrative modifiers, card detail inspection with Previous/Next stepping, full-artwork zoom, random icebreakers (table and card), and Presentation Mode—MUST operate accurately on mixed-deck spreads without assuming all drawn cards share one deck.
- **FR-006**: When **"Tutti"** / **"All"** is active, the tabletop deck stack MUST render a cohesive celestial deck presentation with an accurate localized accessible label for the combined multi-deck pile (with graceful visual fallback if artwork fails to load), and each drawn card MUST display its own deck's front artwork and its own deck's card back artwork when dealt face-down.
- **FR-007**: Persisted reading sessions MUST store and restore **"Tutti"** / **"All"** as a valid active deck selection across page reloads—whether 0 cards are drawn, all drawn cards happen to come from one deck, or drawn cards span multiple decks—while remaining 100% backward compatible with previously saved single-deck and legacy sessions.
- **FR-008**: Shareable spread links MUST support spreads containing cards from multiple decks so opening a mixed-deck link restores **"Tutti"** / **"All"** as the active selection with all cards, order, modifiers, and revealed/concealed states intact and zero invalid-link warnings. Links created in **"Tutti"** mode MUST preserve **"Tutti"** as the active selection when restored, while existing single-deck and legacy shareable links MUST continue restoring cleanly as their respective single deck.
- **FR-009**: Exporting/copying the **Discussion Guide** while **"Tutti"** / **"All"** is active MUST include all revealed drawn cards regardless of source deck and display the localized **"Tutti"** / **"All"** label in the guide header.
- **FR-010**: Changing the **Album** page's deck filter MUST remain completely independent of the **Tarot Reading** deck selector and MUST NOT alter or reset an active **"Tutti"** / **"All"** reading session or its drawn cards.
- **FR-011**: The updated Reading deck selector, announcements, tabletop deck stack, and mixed-deck surfaces MUST be fully bilingual (IT/EN), keyboard-operable, WCAG AA contrast compliant, honor reduced-motion preferences, maintain `>= 44×44 px` touch targets on mobile viewports, and introduce zero horizontal overflow across viewports from `320px` to `1440px+`.

### Key Entities

- **Reading Deck Selection**: The user's active deck choice on the **Tarot Reading** page, representing either a single named deck from the catalog (e.g., **Classico**, **Scrittori famosi**) or the **"Tutti"** / **"All"** selection spanning all registered decks.
- **Combined Card Pool**: The dynamically aggregated, deduplicated collection of every card across all registered decks in the catalog, shuffled and recycled as a unified draw pool whenever **"Tutti"** / **"All"** is active.
- **Mixed-Deck Reading Session**: An active, persisted, or shared reading state under **"Tutti"** / **"All"** whose drawn slots (0 to 5) may combine cards from multiple distinct decks, with each card preserving its own deck association, artwork, card back, and bilingual literary content.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of first-time visitors continue landing on **Classico** / **Classic** by default, and users can select **"Tutti"** (IT) / **"All"** (EN) from the Reading deck dropdown and draw a complete 5-card spread in under 10 seconds with 0 duplicate cards.
- **SC-002**: Under **"Tutti"** / **"All"**, 100% of cards across all registered decks in the catalog are eligible for uniform random drawing and redraw recycling, enabling spreads that freely mix cards from every available deck without duplicates or stalling.
- **SC-003**: 100% of **"Tutti"** / **"All"** sessions (empty, single-deck-by-chance, or mixed-deck) round-trip cleanly across browser reloads; 100% of mixed-deck and **"Tutti"**-mode shareable links restore accurately with 0 false invalid-link warnings while 100% of legacy and single-deck links retain full backward compatibility; and 100% of revealed cards from every deck appear accurately in the copied Discussion Guide.
- **SC-004**: 100% of reading interactions (single draw, Draw All, face-down dealing, reveal, redraw, reorder, narrative modifiers, detail stepping, full-artwork zoom, table/card icebreakers, Presentation Mode, and Album isolation) operate with 0 regressions on mixed-deck spreads.
- **SC-005**: The Reading deck selector and mixed-deck table experience pass automated accessibility verification with 0 WCAG AA violations, maintain `>= 44×44 px` mobile touch targets, respect reduced-motion preferences, and exhibit 0 horizontal overflow across `320px–1440px+` viewports.

## Assumptions

- **Classico** (**Classic** in English) remains the default deck on first load so existing users keep their familiar starting experience; **"Tutti"** (**All** in English) is added as a selectable option in the **Tarot Reading** deck dropdown.
- The user-facing option label is **"Tutti"** in Italian (as requested) and **"All"** in English.
- When **"Tutti"** / **"All"** is active, all cards from all registered decks are combined into a single uniformly shuffled draw pool without duplicates (so adding future decks automatically expands the **"Tutti"** pool).
- Switching the Reading deck dropdown to or from **"Tutti"** / **"All"** follows the existing deck-switch behavior established for multiple decks: it resets the table to a fresh shuffled reading for the newly selected option while preserving language, deal face-down, and reduced-motion settings.
- On the Reading table while **"Tutti"** / **"All"** is selected, the tabletop deck stack presents a cohesive celestial multi-deck visual (such as layered backs from available decks or the unified celestial back) with an accurate localized accessible label, while each drawn face-down card shows its own deck's card back artwork (mirroring physically shuffling multiple decks together).
- The **Album** page already includes an all-decks filter (**Tutti i mazzi** / **All decks**), which remains read-only and independent of the **Tarot Reading** deck selector.
