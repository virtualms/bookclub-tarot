# Feature Specification: Streamlined Intuitive UX & Icon-First Controls

**Feature Branch**: `007-streamline-intuitive-ux`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "elimina \"Tocca per Pescare\" vicino al mazzo, è intuitivo. Per il chiudi basta un'icona di una X. APplica all'UX questo tipo di modifiche e migliorie"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Decluttered Reading Table & Unobstructed Cards via Intuitive Affordances (Priority: P1)

When participants open the reading table or draw cards, the interface trusts natural tabletop affordances instead of repeating obvious instructional cues. The tarot deck stack beside the spread no longer displays a `"Tocca per pescare"` / `"Tap to draw"` badge beneath it, empty spread slots no longer repeat `"Tocca per pescare"` / `"Tap to draw"` five times across the table, revealed tarot cards no longer repeat `"Apri spunti"` / `"View hints"` beneath every card title, face-down cards display their full card-back artwork without a `"Rivela"` / `"Reveal"` text pill stamped over them, and redundant instructional sentences in the footer and card detail modifier section are trimmed away.

**Why this priority**: Removing repetitive instructional text from the deck, empty slots, and cards is the core visual transformation requested by the user—immediately making the reading table feel refined, spacious, and genuinely tactile like a real tarot spread.

**Independent Test**: Can be fully tested by loading the reading table in both Italian and English across empty, partial, face-down, and full (5-card) states, verifying that `"Tocca per pescare"` / `"Tap to draw"`, `"Apri spunti"` / `"View hints"`, `"Rivela"` / `"Reveal"` card-back pills, and verbose instructional hints are absent from the visual interface while clicking/tapping the deck, empty slots, face-down cards, and revealed cards still performs every interaction seamlessly with clear hover, focus, and disabled visual states.

**Acceptance Scenarios**:

1. **Given** the reading table in either Italian or English with 0 to 4 drawn cards, **When** the user views the tabletop deck stack on the left of the spread, **Then** no `"Tocca per pescare"` / `"Tap to draw"` text cue appears near or beneath the deck, and clicking or tapping the deck draws the next card with clear hover and press feedback.
2. **Given** the reading table with all 5 cards drawn, **When** the user views the tabletop deck stack, **Then** no text cue badge appears beneath the deck; instead the deck communicates its full/inactive state visually through dimmed styling and disabled interaction while remaining anchored in place.
3. **Given** a reading table with one or more empty spread slots (`01`–`05`), **When** the user views those empty slots, **Then** they display only their slot number and subtle celestial emblem without repeating `"Tocca per pescare"` / `"Tap to draw"` text, and clicking or tapping an empty slot continues to draw the next card.
4. **Given** revealed and face-down cards on the reading table, **When** the user inspects the spread, **Then** revealed cards display their numeral, artwork, and title cleanly without repeating `"Apri spunti"` / `"View hints"`, and face-down cards display their clean card-back artwork without a `"Rivela"` / `"Reveal"` pill while still flipping open when clicked or tapped.
5. **Given** the page footer and the card detail view when no narrative modifier is active, **When** the user views them in Italian or English, **Then** the footer shows only a concise brand signature (without basic "click any card" instructions) and the optional modifier section omits redundant explanatory helper text.

---

### User Story 2 - Unified Icon-Only Close & Dismiss Controls Across Every Surface (Priority: P1)

Across every modal overlay, spotlight panel, floating mode bar, and dismissible notice, closing or dismissing uses a single, clean icon-only `X` button instead of verbose `"✕ Chiudi"` / `"✕ Close"`, `"✕ Esci"` / `"✕ Exit"`, or `"✕ Dismiss"` text buttons. Every close control shares one cohesive visual style, crisp vector `X` geometry, hover tooltip, and descriptive accessible name.

**Why this priority**: Replacing wordy close/dismiss controls with a clean `X` icon was explicitly requested by the user and establishes immediate visual consistency across all dialogs, overlays, and banners.

**Independent Test**: Can be fully tested by opening and closing each dismissible surface in both Italian and English—card detail dialog, enlarged card artwork view, manual copy fallback dialog (for both guide and share link), icebreaker spotlight, presentation mode floating bar, and invalid share-link notice—confirming each displays a clean icon-only `X` button with zero visible "Chiudi" / "Close" / "Dismiss" / "Exit" button text, exposes a localized hover tooltip and accessible label, and dismisses reliably via mouse, touch, or keyboard.

**Acceptance Scenarios**:

1. **Given** the card detail dialog, the enlarged card artwork view, or the manual copy fallback dialog is open in either Italian or English, **When** the user inspects the header close control, **Then** it renders as a clean icon-only `X` button with no visible `"Chiudi"` / `"Close"` text, provides a localized tooltip and accessible label, and closes the overlay immediately when activated.
2. **Given** the table-level icebreaker spotlight is visible, **When** the user inspects its controls, **Then** dismissal is provided by a clean icon-only `X` button positioned in the spotlight's upper-right area (rather than a `"✕ Chiudi"` / `"✕ Dismiss"` text button in the action bar), keeping the bottom actions focused on picking another prompt and opening the card.
3. **Given** Presentation Mode (Clean Table) is active, **When** the user inspects the floating presentation bar, **Then** exiting Presentation Mode is represented by a clean icon-only `X` button (with localized tooltip and accessible label for exiting Presentation Mode) rather than `"✕ Esci"` / `"✕ Exit"` text, keeping the floating bar minimal and unobtrusive.
4. **Given** an invalid shared-link warning banner is shown, **When** the user views its dismiss control, **Then** it uses the same crisp vector `X` icon treatment as all other close buttons in the application.

---

### User Story 3 - Icon-First Micro-Controls for Card Toolbars, Artwork Zoom & Overlay Navigation (Priority: P2)

Extending the same intuitive, low-clutter UX principle across the rest of the interface, repetitive micro-controls drop unnecessary text labels in favor of crisp, unified vector icons paired with tooltips and accessible names. Beneath each card on the table, the redraw action becomes an icon-only button matching its adjacent left/right reorder arrows; inside the card detail view, the artwork zoom indicator becomes a discreet corner icon badge that does not obscure the illustration; and card-to-card navigation inside both the card detail view and the enlarged artwork lightbox uses compact, clean arrow icon buttons.

**Why this priority**: Eliminating repeated `"Ripesca"` / `"Redraw"` text across up to five cards, lifting `"Ingrandisci"` / `"Full view"` text off the card artwork, and compacting overlay navigation buttons completes the UX polish consistently from the reading table down to every modal detail.

**Independent Test**: Can be fully tested by dealing a 3-to-5-card spread, inspecting the symmetrical icon-only slot toolbar (`move left`, `redraw`, `move right`) beneath each card, opening a card detail view to verify the unobtrusive corner zoom icon and compact previous/next navigation icons, entering the enlarged artwork view to verify compact previous/next navigation icons, and confirming every control provides a localized tooltip, accessible label, and full functionality in both Italian and English.

**Acceptance Scenarios**:

1. **Given** a spread of 2 to 5 revealed cards on the reading table, **When** the user views the action toolbar beneath each card, **Then** the redraw control appears as a clean icon-only button matching the visual weight and size of the adjacent left/right reorder arrow buttons (with no repeated `"Ripesca"` / `"Redraw"` label under every card), and activating it replaces that slot's card as before.
2. **Given** the card detail dialog is open for a revealed card, **When** the user views the interactive card artwork preview, **Then** the zoom affordance appears as a compact, discreet corner icon badge rather than a centered text pill reading `"Ingrandisci"` / `"Full view"`, leaving the tarot illustration unobstructed while opening the enlarged artwork view on click or tap.
3. **Given** a spread with 2 or more revealed cards and either the card detail dialog or the enlarged artwork view open, **When** the user views the card navigation controls, **Then** previous and next card navigation uses clean icon-only directional arrow buttons with localized tooltips and accessible names rather than verbose `"Carta precedente"` / `"Previous card"` and `"Carta successiva"` / `"Next card"` text labels, and keyboard Left/Right arrows continue to step between cards smoothly.
4. **Given** all icon-only controls across the toolbar, card slots, dialogs, spotlight, lightbox, and banners, **When** the user inspects them side by side, **Then** every icon renders as crisp vector artwork with consistent line weight, alignment, and hover/focus feedback rather than inconsistent plain text symbols.

---

### User Story 4 - Accessible, Responsive & Bilingual Ergonomics Without Visual Clutter (Priority: P3)

Streamlining visible labels never comes at the cost of accessibility, discoverability, or mobile usability. Every icon-only control and label-free interactive surface preserves clear localized screen-reader descriptions, hover tooltips for pointer users, visible keyboard focus indicators, WCAG AA contrast, comfortable mobile touch targets, and polite live status announcements across Italian and English.

**Why this priority**: Guarantees that making the interface visually minimal and intuitive upholds inclusivity and feels effortless across desktop, tablet, and mobile devices.

**Independent Test**: Can be fully tested across desktop and mobile viewports (320px to 1440px+) using keyboard-only navigation, automated accessibility checks, and IT/EN language switching, verifying that every icon-only control has a localized accessible name and tooltip, meets minimum touch target sizes on mobile, satisfies WCAG AA contrast, respects reduced-motion preferences, and produces zero horizontal overflow.

**Acceptance Scenarios**:

1. **Given** any icon-only button or label-free interactive target (deck, empty slot, face-down card, revealed card, zoomable artwork, close `X`, redraw, reorder, previous/next navigation), **When** a screen-reader or keyboard user focuses it in Italian or English, **Then** it displays a clear visible focus indicator and announces a complete, localized description of its action.
2. **Given** a desktop pointer user hovering over any icon-only button (close `X`, redraw, reorder, zoom, previous/next navigation, presentation exit, toolbar utility icons), **When** they pause over the control, **Then** a concise localized tooltip clarifies the action in the active language (Italian or English).
3. **Given** a mobile viewport (320px–480px wide), **When** the user interacts with icon-only close buttons, card slot action icons, and dialog navigation icons, **Then** all interactive touch targets remain comfortably tappable (at least 44×44 px) with zero horizontal overflow or overlapping controls.
4. **Given** the user switches between Italian and English at any point, **When** they inspect tooltips, accessible labels, and remaining domain-specific labels, **Then** every string updates immediately to the selected language while preserving the active reading state.

---

### Edge Cases

- **Full 5-card spread on the tabletop deck**: Without a bottom text cue beneath the deck, the disabled visual state (dimmed deck stack, non-interactive cursor, suppressed hover lift) and all 5 populated slots must make it unmistakably clear that the spread is full, while keyboard/assistive users still receive the localized "spread complete" label and announcement.
- **Single revealed card in overlays**: When only 1 revealed card exists on the table, previous/next navigation icons in the card detail view and enlarged artwork lightbox remain hidden (no pointless disabled arrows), while the header icon-only `X` close button remains cleanly aligned.
- **Broken or missing card artwork in card detail view**: Even if a card's illustration fails to load, the corner zoom icon badge and interactive frame remain cleanly positioned and operable without overlapping fallback messaging.
- **Rapid consecutive redraws or card stepping**: Removing text labels from slot redraw and dialog navigation buttons must keep button dimensions fixed so clicking rapidly never causes layout jitter or shifting focus targets.
- **Keyboard focus restoration after icon-only dismissal**: Activating any icon-only `X` button (card detail, lightbox, copy fallback, icebreaker spotlight, presentation bar) must preserve the exact focus-restoration behavior to the triggering element and layered Escape-key dismissal order.
- **Touch devices without hover tooltips**: Removing visible text cues on the deck, empty slots, cards, close `X`, redraw, and navigation controls must rely on universally recognizable visual affordances (stacked deck, framed slots, card backs/fronts, universal `X`, circular refresh arrow, directional arrows, corner expand icon) so touch users never depend on hover tooltips to understand an action.
- **Reduced motion preference**: Hover highlights, subtle elevation changes, and transitions on decluttered interactive surfaces and icon buttons must respect user reduced-motion preferences.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The tabletop tarot deck stack MUST NOT display visible instructional text cues (`"Tocca per pescare"`, `"Tap to draw"`, `"Stesa completa"`, or `"Spread full"`) near or beneath the deck; interactivity MUST be conveyed through natural deck styling, hover/press/focus states, and a clear dimmed disabled state when 5 cards are drawn.
- **FR-002**: Empty spread slots (`01`–`05`) MUST NOT display visible `"Tocca per pescare"` / `"Tap to draw"` text labels; each empty slot MUST display its slot number and subtle celestial emblem with clear hover/focus framing while remaining clickable/tappable to draw the next card.
- **FR-003**: Revealed tarot cards on the reading table MUST NOT display a repeated `"Apri spunti"` / `"View hints"` sub-label beneath the card title; face-down cards on the reading table MUST NOT display a `"Rivela"` / `"Reveal"` text pill over the card-back artwork, while remaining clearly interactive via hover/focus styling and accessible labels.
- **FR-004**: Every close and dismiss control across the application—specifically in the card detail dialog, the enlarged card artwork lightbox, the manual copy fallback dialog, the icebreaker spotlight, the presentation mode floating bar, and the invalid share-link notice banner—MUST render as a clean icon-only `X` button without accompanying `"Chiudi"`, `"Close"`, `"Dismiss"`, or `"Esci"` / `"Exit"` visible text.
- **FR-005**: In the icebreaker spotlight, the icon-only `X` dismiss button MUST be placed cleanly in the spotlight's upper-right header area so dismissal is visually separated from the primary prompt actions (`"Un altro spunto"` / `"Pick another"` and `"Apri carta"` / `"Open card"`).
- **FR-006**: In each drawn card's tabletop action toolbar, the redraw action MUST render as a clean icon-only button matching the visual style and proportions of the adjacent left/right reorder arrow buttons, removing the repeated `"Ripesca"` / `"Redraw"` visible text beneath every card on the table.
- **FR-007**: Inside the card detail dialog, the zoomable artwork preview MUST replace the centered `"Ingrandisci"` / `"Full view"` text pill with a discreet, compact corner zoom icon badge that keeps the card illustration unobstructed.
- **FR-008**: Inside both the card detail dialog and the enlarged card artwork lightbox, previous-card and next-card navigation controls (when 2 or more revealed cards exist) MUST render as clean icon-only directional arrow buttons without verbose `"Carta precedente"` / `"Previous card"` or `"Carta successiva"` / `"Next card"` visible text.
- **FR-009**: The page footer MUST drop basic interaction instructions (such as "click any card for hints") and present only a concise, atmospheric brand signature in both Italian and English; the optional narrative modifier section inside the card detail dialog MUST omit redundant explanatory helper copy when no modifier is active.
- **FR-010**: All icon-only controls across the interface (close `X`, redraw, reorder arrows, previous/next navigation, artwork zoom, presentation mode, share, copy guide, new reading) MUST use crisp, visually consistent vector iconography rather than mismatched plain text symbols.
- **FR-011**: Every icon-only button and label-free interactive surface MUST provide a complete, localized accessible name for assistive technologies in both Italian and English, and every icon-only button MUST provide a concise localized hover tooltip.
- **FR-012**: Domain-specific controls whose meaning is not universally conveyed by a single icon (such as quick-deal card counts, `"Pesca coperte"` / `"Deal face-down"`, `"Rivela tutte"` / `"Reveal All"`, `"Spunto casuale"` / `"Random Icebreaker"`, `"Un altro spunto"` / `"Pick another"`, `"Apri carta"` / `"Open card"`, `"Ripesca carta"` / `"Redraw card"` inside the detail dialog, `"Seleziona tutto"` / `"Select all"`, and narrative modifier names) MUST retain their concise, localized text labels.
- **FR-013**: All icon-only controls MUST maintain WCAG AA color contrast, visible keyboard focus outlines, preserved focus-restoration and keyboard shortcut behavior (Escape, Left/Right arrows), and comfortable touch targets (at least 44×44 px on mobile viewports) with zero horizontal overflow across viewports from 320px to 1440px+.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Zero instances of `"Tocca per pescare"` / `"Tap to draw"`, `"Apri spunti"` / `"View hints"`, `"Rivela"` / `"Reveal"` card-back pills, `"Ingrandisci"` / `"Full view"` artwork overlay pills, or repeated tabletop `"Ripesca"` / `"Redraw"` card-slot text labels appear visually anywhere on the reading table or card overlays in either Italian or English.
- **SC-002**: 100% of dismiss/close controls across all 6 dismissible surfaces (card detail dialog, enlarged artwork lightbox, manual copy fallback dialog, icebreaker spotlight, presentation mode bar, and invalid share notice) render as consistent icon-only `X` buttons with zero visible `"Chiudi"` / `"Close"` / `"Dismiss"` / `"Esci"` / `"Exit"` text labels.
- **SC-003**: 100% of icon-only buttons and label-free interactive targets pass automated accessibility audits (WCAG AA contrast, non-empty localized accessible names, keyboard operability, focus restoration) and maintain at least 44×44 px touch targets on mobile viewports with zero horizontal overflow across 320px–1440px+.
- **SC-004**: On an empty reading table, all 6 repetitive draw-prompt text labels (1 beneath the deck and 5 across empty slots) are eliminated; on a full 5-card revealed spread, all 11 repetitive table-level text labels (1 deck cue, 5 card-open sub-labels, and 5 tabletop redraw labels) are eliminated while preserving 100% of existing reading, drawing, flipping, redrawing, reordering, zooming, icebreaker, sharing, and presentation workflows.

## Assumptions

- The tabletop deck's subtle heading (`"Mazzo"` / `"Deck"`) aligned with the slot numbers (`01`–`05`) is retained as structural orientation rather than an instructional cue, keeping the top alignment of the reading table balanced.
- Inside the card detail view, the standalone secondary redraw button beneath the enlarged card preview keeps a concise label (`"Ripesca carta"` / `"Redraw card"`) alongside the unified redraw icon because it appears only once in a detail pane where space is ample and users expect explicit confirmation of a destructive card replacement; only the 5×-repeated tabletop slot redraw button becomes icon-only.
- Domain-specific commands in the upper quick-commands bar (`"Stesa rapida"`, `"Pesca coperte"`, `"Rivela tutte"`, `"Spunto casuale"`) and spotlight actions (`"Un altro spunto"`, `"Apri carta"`) retain concise text labels because icons alone would reduce clarity for first-time bookclub participants.
- Existing keyboard interactions (Escape layered dismissal, Left/Right arrow card stepping in detail and lightbox views, Tab navigation, and focus restoration) and polite live screen-reader announcements remain unchanged in behavior.
- Visual affordances (card stack depth, hover lift, golden border highlight, pointer cursor, dimmed disabled deck state, and subtle corner zoom icon) provide clear cues on both mouse and touch devices without needing verbose instructional text.
