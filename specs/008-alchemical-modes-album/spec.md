# Feature Specification: Alchemical Top Navigation Bar, Card Album & Settings Modes

**Feature Branch**: `008-alchemical-modes-album`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "Crea una modalità \"album\" per la visualizzazione delle carte. Crea un barra superiore dove poter selezionare le modalità \"Lettura Tarocchi\", \"Album\", \"Settings\". Ognuna di queste modalità deve essere rappresentata da un simbolo alchemico"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Alchemical Top Navigation Bar for Switching Application Modes (Priority: P1)

At the top of the application, a sleek navigation bar lets participants switch seamlessly among three primary modes: **Lettura Tarocchi** (**Tarot Reading**), **Album**, and **Settings**. Each mode is represented by a distinctive, crisp alchemical symbol paired with its mode label, highlighting the active mode clearly while preserving the user's current reading session whenever they move between modes.

**Why this priority**: The top mode selector with alchemical symbols establishes the overarching navigation architecture and distinctive mystical identity that unlocks both the Album and Settings experiences.

**Independent Test**: Can be fully tested by loading the application in Italian and English across desktop, tablet, and mobile viewports, confirming all three modes appear in the top navigation bar each with its unique alchemical vector emblem, switching among all three modes via pointer and keyboard, and verifying that an active spread drawn in Tarot Reading mode remains completely intact after visiting Album and Settings and returning.

**Acceptance Scenarios**:

1. **Given** a user opens the application for the first time, **When** the page loads, **Then** the top navigation bar is visible above the main header/content with three selectable modes—**"Lettura Tarocchi"** (IT) / **"Tarot Reading"** (EN), **"Album"**, and **"Settings"**—each accompanied by a distinct alchemical symbol, with **Lettura Tarocchi / Tarot Reading** active by default.
2. **Given** a user has drawn 1 to 5 cards (with optional modifiers or face-down states) in Tarot Reading mode, **When** they switch to **Album** or **Settings** and then return to **Lettura Tarocchi / Tarot Reading**, **Then** their exact spread, card order, revealed states, and narrative modifiers are preserved without loss.
3. **Given** a user activates Presentation Mode (Clean Table) while in Tarot Reading mode, **When** Presentation Mode is active, **Then** the top navigation bar hides cleanly along with the other table chrome so the spread fills the stage unobstructed, and reappears immediately upon exiting Presentation Mode.
4. **Given** a user receives and opens a shared reading link while browsing or on a fresh visit, **When** the shared reading loads, **Then** the application opens directly in **Lettura Tarocchi / Tarot Reading** mode so the shared spread is immediately visible.

---

### User Story 2 - Album Mode: Complete 22 Major Arcana Collector Gallery & Inspection (Priority: P1)

Selecting **Album** opens a dedicated visual gallery showcasing all 22 Major Arcana cards (`0` The Fool through `XXI` The World) in canonical order. Readers can admire the full illustrated collection at a glance, filter cards by title, Roman numeral, or literary keyword, and click or tap any card to open a rich inspection view with full literary commentary, discussion prompts, card-to-card stepping across the album, and unobstructed full-artwork enlargement—all without disturbing their active reading table.

**Why this priority**: Providing a dedicated collector album to browse, search, and inspect all 22 tarot illustrations and their literary discussion prompts is the central functional goal requested by the user.

**Independent Test**: Can be fully tested by switching to **Album** mode in Italian and English, confirming all 22 Major Arcana appear in canonical order (`0`–`XXI`) with loaded illustrations and titles, filtering cards by title/numeral/keyword (including an empty-match state with instant reset), opening any card to inspect its literary description and discussion hints, stepping forward/backward across album cards, opening the full-artwork enlarged lightbox, and confirming the Tarot Reading spread remains unchanged.

**Acceptance Scenarios**:

1. **Given** the user selects **Album** in the top navigation bar, **When** the Album view renders, **Then** all 22 Major Arcana cards are displayed in canonical numeric order (`0` to `XXI`) in a responsive gallery grid showing each card's artwork, Roman numeral, and localized title.
2. **Given** the user is browsing the Album, **When** they type a card title, Roman numeral, or literary keyword into the album search field, **Then** the gallery filters in real time to matching cards, displays the matching count (e.g., `3 / 22`), and provides a quick clear control; if no card matches, a helpful empty-search message with a clear action is shown.
3. **Given** the user clicks or taps any card in the Album gallery, **When** the card inspection overlay opens, **Then** it displays the card's artwork preview (with corner zoom affordance), Roman numeral, localized title, literary keywords, narrative interpretation, and all book club discussion hints, without showing reading-table mutation controls (such as "Redraw card" or spread-slot modifier pickers).
4. **Given** the user is inspecting a card in the Album overlay, **When** they activate the next/previous icon controls or press Left/Right arrow keys, **Then** the inspection steps smoothly through the visible album cards; activating the artwork preview opens the full-viewport unobstructed lightbox (also supporting next/previous stepping and layered Escape dismissal); closing the overlay via its icon-only `X` button or Escape restores focus to the corresponding card in the album grid.

---

### User Story 3 - Settings Mode: Centralized Preferences & Reading Defaults (Priority: P2)

Selecting **Settings** opens a calm, organized preferences view where participants can configure their experience in one place: choosing the interface language (Italian / English), toggling the default face-down dealing behavior, toggling reduced UI animations (in addition to automatic system preference support), resetting the active reading session when cards are on the table, and reading a brief overview of the 22-card literary tarot deck.

**Why this priority**: Makes the third top-bar mode genuinely useful and cohesive with existing application capabilities rather than an empty placeholder, while keeping the main reading table uncluttered.

**Independent Test**: Can be fully tested by switching to **Settings**, toggling Language (`IT` ↔ `EN`), Deal face-down mode, and Reduce motion preference, confirming each setting takes effect immediately across all modes and persists across page reloads, and triggering Reset Reading from Settings to confirm the spread clears cleanly.

**Acceptance Scenarios**:

1. **Given** the user is in **Settings** mode, **When** they change the language between Italian and English, **Then** the entire application (top navigation labels, Settings copy, Album cards, and Tarot Reading table) updates immediately and persists across page reloads.
2. **Given** the user is in **Settings** mode, **When** they toggle the "Deal face-down" / "Pesca coperte" preference, **Then** the setting stays synchronized with the Tarot Reading table's face-down toggle and persists across reloads.
3. **Given** the user is in **Settings** mode, **When** they toggle the "Reduce animations" / "Riduci animazioni" preference, **Then** non-essential decorative animations and hover lifts are immediately suppressed throughout the app and the preference persists across reloads.
4. **Given** cards are currently drawn on the reading table, **When** the user activates the reset-reading action inside **Settings**, **Then** the active reading spread is cleared, confirmation feedback is provided, and returning to Tarot Reading shows a fresh empty table; when the table is already empty, the reset action clearly indicates there is no active reading to clear (disabled state).

---

### User Story 4 - Cohesive Alchemical Visual Craft, Accessibility & Responsive Ergonomics (Priority: P3)

Across desktop, tablet, and mobile viewports (320px to 1440px+), the alchemical top navigation bar, Album gallery, and Settings surface maintain the Midnight Celestial & Art Nouveau aesthetic, crisp vector alchemical iconography, full keyboard navigation, WCAG AA color contrast, localized screen-reader announcements, and comfortable touch targets (`>= 44×44 px` on mobile) with zero horizontal overflow.

**Why this priority**: Ensures the expanded multi-mode experience preserves the high visual craft, responsiveness, and inclusivity established across the rest of the application.

**Independent Test**: Can be fully tested across wide desktop, tablet, standard mobile, and compact mobile viewports using keyboard-only navigation, automated accessibility checks, and IT/EN switching across all three modes, verifying zero WCAG AA violations, zero horizontal overflow, and `>= 44×44 px` mobile touch targets on every navigation item and interactive control.

**Acceptance Scenarios**:

1. **Given** a narrow mobile viewport (320px–480px wide), **When** the user views the top alchemical navigation bar, **Then** all three mode buttons remain cleanly aligned, readable, and comfortably tappable (at least 44×44 px) with zero horizontal overflow or text clipping.
2. **Given** a keyboard or screen-reader user navigating the top bar, **When** they move focus across the three mode items and activate one, **Then** the active mode is clearly communicated semantically and visually with a high-contrast focus indicator, and the main workspace updates smoothly.
3. **Given** a user switches between Italian and English while viewing Album or Settings (including while an Album card inspection overlay or enlarged artwork lightbox is open), **When** the language changes, **Then** all navigation labels, alchemical symbol descriptions, card titles, keywords, descriptions, hints, and settings labels update live without closing the active view.

---

### Edge Cases

- **Switching modes while an overlay or spotlight is open**: Switching from Tarot Reading to Album or Settings cleanly closes any open reading-detail overlay so stale modal content never carries over into another mode, while preserving the underlying drawn cards on the reading table.
- **Filtering Album down to 1 card and opening inspection**: When an active search filter leaves only 1 matching card in the Album, opening that card's inspection view (or enlarged lightbox) hides previous/next navigation arrows rather than showing inactive arrows.
- **Broken or missing card illustration in Album**: If any card illustration fails to load in the Album grid or Album inspection/lightbox view, the card remains readable with its numeral, title, and visual description fallback without breaking layout or throwing errors.
- **Same-tab shared reading link navigation while in Album or Settings**: If a user is currently in Album or Settings and navigates to a shared `#r=...` reading link in the same tab, the app automatically switches back to **Lettura Tarocchi / Tarot Reading** mode and hydrates the shared spread (or shows the invalid-link recovery banner if malformed).
- **Keyboard Escape layering in Album**: When both the Album card inspection view and its enlarged artwork lightbox are open, pressing Escape once closes only the lightbox (returning focus to the artwork preview), and pressing Escape a second time closes the inspection view (returning focus to the triggering card in the Album grid).
- **Compact smartphone layout (`320px`)**: In the top bar at `320px`, mode labels and alchemical symbols remain legible and properly spaced without wrapping awkwardly or causing horizontal scrolling, and the Album grid adapts gracefully (2 columns on standard phones, 1–2 balanced columns on compact screens).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST display a persistent top navigation bar (in standard interactive mode) allowing users to select among three modes: **"Lettura Tarocchi"** (IT) / **"Tarot Reading"** (EN), **"Album"**, and **"Settings"**.
- **FR-002**: Each of the three modes in the top navigation bar MUST be represented by a distinct, crisp vector alchemical symbol:
  - **Lettura Tarocchi / Tarot Reading**: Alchemical Sun / Gold symbol (circle with centered point — representing illumination and reading).
  - **Album**: Alchemical Philosopher's Stone symbol (geometric circle enclosing a triangle and inner circle — representing the complete 22-Arcana collection).
  - **Settings**: Alchemical Mercury / Quicksilver symbol (crowned circle above a cross — representing calibration and transformation).
- **FR-003**: The application MUST open in **Lettura Tarocchi / Tarot Reading** mode by default, clearly highlight the currently active mode visually and semantically in the top navigation bar, and hide the top navigation bar while Presentation Mode (Clean Table) is active.
- **FR-004**: Switching among **Lettura Tarocchi / Tarot Reading**, **Album**, and **Settings** MUST preserve the user's current Tarot Reading session state (drawn cards, order, face-down/revealed flags, and narrative modifiers) completely untouched.
- **FR-005**: In **Album** mode, the application MUST display all 22 Major Arcana cards in canonical order (`0` through `XXI`) inside a responsive collector grid showing each card's full illustration, Roman numeral, and localized title.
- **FR-006**: **Album** mode MUST provide a live search/filter input matching against card title, Roman numeral, and localized literary keywords, displaying the visible card count (e.g., `22` total or `X / 22` when filtered), a quick clear-search button, and a clear empty-state message with a reset control when no cards match.
- **FR-007**: Clicking, tapping, or activating any card in **Album** mode MUST open a dedicated read-only card inspection view showing its zoomable illustration (with corner zoom icon badge), Roman numeral, title, literary keywords, narrative interpretation, and book club discussion hints, without displaying spread-slot mutation controls (no redraw button and no per-slot modifier assignment).
- **FR-008**: The Album card inspection view MUST support stepping between cards in the active Album list (via icon-only previous/next controls and Left/Right keyboard arrows when 2+ cards are visible) and MUST allow opening the unobstructed full-viewport enlarged artwork lightbox with consistent icon-only `X` dismissal, layered Escape behavior, and focus restoration.
- **FR-009**: In **Settings** mode, users MUST be able to view and configure:
  - Interface language (**Italiano** / **English**), updating live and persisting across reloads.
  - Default dealing preference (**Pesca coperte** / **Deal face-down**), synchronized with the reading table toggle and persisted across reloads.
  - Reduced motion preference (**Riduci animazioni** / **Reduce animations**), immediately suppressing non-essential animations when enabled and persisting across reloads alongside automatic system reduced-motion support.
  - Current reading session reset (**Nuova Lettura** / **New Reading**), clearing drawn cards with clear confirmation feedback and disabled when no cards are drawn.
  - A concise informational overview of the 22 Major Arcana book club deck.
- **FR-010**: Opening or navigating to a shared reading link (`#r=...`) MUST automatically switch the active mode to **Lettura Tarocchi / Tarot Reading** so the shared spread (or invalid-link notice) is immediately visible.
- **FR-011**: Quick language switching (`IT` / `EN`) MUST remain accessible without regression (both synced with **Settings** and accessible from the top bar) so bilingual book club groups can switch languages immediately during live discussion.
- **FR-012**: All new navigation controls, Album cards, search controls, inspection/lightbox overlays, and Settings controls MUST be fully bilingual (Italian and English), keyboard-operable, WCAG AA contrast compliant, respect reduced-motion preferences, maintain at least 44×44 px touch targets on mobile viewports, and introduce zero horizontal overflow across viewports from 320px to 1440px+.

### Key Entities *(include if feature involves data)*

- **AppMode**: Represents the active top-level workspace (`reading` for Lettura Tarocchi / Tarot Reading, `album` for Album, `settings` for Settings); transient UI navigation state defaulting to `reading`.
- **AlbumViewState**: Represents transient browsing state within Album mode, including the active search query string, the currently inspected album card identifier (when open), and whether its full-artwork enlarged view is open.
- **UserPreferences**: Represents persisted user-configurable settings across reloads: preferred language (`it` | `en`), default face-down dealing flag (`boolean`), and optional in-app reduced-motion override (`boolean`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All three modes (**Lettura Tarocchi / Tarot Reading**, **Album**, **Settings**) are selectable from the top navigation bar in 1 click/tap, each displaying its own unique crisp vector alchemical symbol, with 0 visual overlap or horizontal overflow across 320px–1440px+ viewports.
- **SC-002**: 100% of the 22 Major Arcana cards (`0`–`XXI`) render in canonical order in **Album** mode with loaded illustrations, live keyword/title/numeral filtering, read-only detail inspection, card-to-card stepping, and full-viewport artwork zoom while leaving any active reading spread 100% unchanged upon returning to Tarot Reading mode.
- **SC-003**: 100% of preferences configured in **Settings** (language, deal face-down default, reduced motion) apply immediately across all modes and persist accurately across page reloads.
- **SC-004**: Every mode view (Tarot Reading, Album grid, Album card inspection, Album artwork lightbox, and Settings) passes automated accessibility checks (0 WCAG AA violations), full keyboard navigation & focus-restoration checks, and `>= 44×44 px` mobile touch-target checks.

## Assumptions

- The three alchemical symbols—**Sun / Gold** (Tarot Reading), **Philosopher's Stone** (Album), and **Mercury** (Settings)—were chosen for historical authenticity, thematic resonance, and unmistakable geometric legibility at small icon sizes (avoiding a plain crescent moon that users commonly misread as a dark-mode toggle).
- The Italian mode labels use **"Lettura Tarocchi"**, **"Album"**, and **"Settings"** directly matching the user's phrasing; in English they appear as **"Tarot Reading"**, **"Album"**, and **"Settings"**.
- Active workspace mode (`reading` / `album` / `settings`) is transient navigation state (always starting on Tarot Reading on a fresh visit or shared reading link), whereas user preferences configured in Settings (language, deal face-down default, reduced motion) persist locally across reloads.
- Keeping a compact `IT / EN` switcher integrated alongside the top bar (in sync with the full Language selector inside Settings) preserves fast one-tap language switching during live book club discussions while giving Settings complete preference management.
- All close/dismiss buttons and previous/next overlay navigation buttons introduced for Album inspection and lightbox follow the unified icon-only vector design established in the previous UX refinement.
