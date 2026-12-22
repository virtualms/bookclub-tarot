# Feature Specification: Icebreaker Prompt Picker & Presentation Mode

**Feature Branch**: `005-icebreaker-presentation-mode`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "VOrrei implementare • \"Estrai uno spunto casuale\" (Rompighiaccio): un pulsante rapido dentro la carta (o sul tavolo) che evidenzia una singola domanda a caso tra quelle pescate, ideale quando cala il silenzio nel gruppo. • Modalità Presentazione / Tavolo Pulito: un toggle che nasconde header/controlli e ingrandisce al massimo le carte stese, pensato per quando qualcuno condivide lo schermo o tiene l'iPad al centro del tavolo."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Table-Wide Random Icebreaker Prompt (Priority: P1)

During a book club discussion, conversation occasionally pauses and members are unsure which of the drawn cards or questions to tackle next. From the reading table, any participant can trigger a quick "Random Icebreaker" action to immediately surface and highlight a single discussion question picked at random from across all currently revealed cards in the spread.

**Why this priority**: Breaking silence with a single focused question from the active spread is the primary conversational value of the icebreaker feature and directly addresses the core group dynamic described by the user.

**Independent Test**: Can be fully tested by dealing a spread of revealed cards, triggering the table icebreaker button, verifying a single prompt from one of the revealed cards is spotlighted with its source card attribution, cycling to another prompt without immediate repetition, opening the source card from the spotlight, and dismissing the spotlight.

**Acceptance Scenarios**:

1. **Given** a reading table with at least one revealed card, **When** the user activates the table-level "Random Icebreaker" action, **Then** the interface displays an icebreaker spotlight featuring one randomly chosen discussion question from the revealed cards, clearly identifying the source card (slot number, numeral, title, and active narrative lens if assigned) and visually marking the source card on the table.
2. **Given** an active table icebreaker spotlight and a spread whose revealed cards have at least two total prompts, **When** the user activates "Pick another", **Then** a different discussion question is selected without immediately repeating the previously shown prompt, and previously shown prompts in the current spread are not repeated until all available prompts have been cycled through.
3. **Given** an active table icebreaker spotlight, **When** the user selects the "Open card" action on the spotlight, **Then** the source card's detail view opens with that exact spotlighted question highlighted in its prompt list.
4. **Given** an active table icebreaker spotlight, **When** the user dismisses it, **Then** the spotlight closes, any source-card table highlight clears, and focus returns cleanly to an appropriate control without disrupting the spread.
5. **Given** an empty reading table or a spread where all drawn cards are currently face-down, **When** the user views the table controls, **Then** the table-level "Random Icebreaker" action is disabled and concealed cards' prompts are never exposed.

---

### User Story 2 - Presentation / Clean Table Mode (Priority: P2)

When a book club host shares their screen over a video call or places a tablet in the middle of the table, page headers, deck controls, editing bars, and empty slots create visual clutter and shrink the tarot artwork. The host can toggle Presentation Mode (Clean Table) to hide surrounding navigation and editing chrome so the drawn cards expand to fill the screen as a dramatic, legible centerpiece.

**Why this priority**: Presentation Mode transforms the reading table for shared-screen and in-person tablet gatherings, delivering the second major user-requested capability independently of the icebreaker picker.

**Independent Test**: Can be fully tested by dealing 1 to 5 cards, toggling Presentation Mode on, verifying headers/controls/empty slots/editing bars are hidden while drawn cards expand significantly, verifying cards remain interactive (revealable if face-down, inspectable in detail and artwork zoom when revealed), and exiting via both the visible exit button and the Escape key.

**Acceptance Scenarios**:

1. **Given** a spread with at least one drawn card, **When** the user activates the Presentation Mode toggle, **Then** the page header, deck control bar, footer, empty placeholder slots, and per-slot editing controls (reorder, redraw, narrative lens selectors) are hidden, while the drawn cards expand to maximize available viewport space with clear legibility and preserved artwork aspect ratios.
2. **Given** Presentation Mode is active and a drawn card has an assigned narrative lens, **When** the user views the clean table, **Then** the card displays its assigned narrative lens as a clean read-only badge without showing the full lens picker controls.
3. **Given** Presentation Mode is active with both face-down and revealed cards on the table, **When** the user activates a face-down card, **Then** the card flips to reveal itself directly on the presentation table; and **When** the user activates a revealed card, **Then** its card detail view (and full-viewport artwork zoom) remains accessible without leaving Presentation Mode.
4. **Given** Presentation Mode is active with no detail dialog or artwork zoom open, **When** the user activates the discreet floating Exit button or presses the Escape key, **Then** Presentation Mode turns off immediately, the full reading table controls reappear with the exact same spread state, and keyboard focus returns to the Presentation Mode toggle.
5. **Given** an empty reading table with zero drawn cards, **When** the user views the table controls, **Then** the Presentation Mode toggle is disabled so the user is never stranded on an empty screen without draw controls.

---

### User Story 3 - Card-Level Random Icebreaker Inside Card Details (Priority: P3)

When the group is already focused on a single tarot card inside its detail view and wants to pick one question quickly instead of reading down the list, a participant can trigger a quick "Random Icebreaker" button right next to that card's discussion prompts to highlight one of that card's questions on the spot.

**Why this priority**: Complements the table-wide icebreaker by letting groups already exploring a specific arcana draw a single question directly inside the card without closing the detail view.

**Independent Test**: Can be fully tested by opening any revealed card's detail view, clicking the card-level icebreaker button, confirming one of that card's prompts receives clear visual emphasis and a highlighted state announcement, and clicking again to verify a different prompt on the same card is highlighted without immediate repetition.

**Acceptance Scenarios**:

1. **Given** the detail view is open for a revealed card, **When** the user activates the in-card "Random Icebreaker" button, **Then** one discussion prompt belonging to that card is randomly selected, visually highlighted with clear emphasis and a status label, and announced to assistive technologies.
2. **Given** a prompt is already highlighted inside the card detail view and the card has multiple prompts, **When** the user activates the in-card "Random Icebreaker" button again, **Then** a different prompt on that card is highlighted, cycling through all prompts of that card before repeating any previously highlighted prompt.
3. **Given** a prompt is highlighted inside the card detail view, **When** the user steps to the previous/next revealed card or redraws that card in place, **Then** any previous prompt highlight is cleared so the newly displayed card starts clean.

---

### User Story 4 - Seamless Combined Experience in Presentation Mode & Bilingual Live Updates (Priority: P4)

While presenting a spread on a shared screen or tablet in Presentation Mode, the host may still want to break silence with a single icebreaker question without leaving the clean view, and bilingual groups may switch between Italian and English while an icebreaker prompt is highlighted.

**Why this priority**: Ensures the two new capabilities work harmoniously together and remain fully consistent with the application's bilingual (Italian/English) experience and accessibility guarantees.

**Independent Test**: Can be fully tested by entering Presentation Mode with revealed cards, triggering the quick icebreaker action from the discreet floating presentation bar, verifying the spotlight appears cleanly without restoring editing chrome, verifying Escape layering across lightbox → detail view → Presentation Mode, and verifying language switches translate an active icebreaker prompt in place.

**Acceptance Scenarios**:

1. **Given** Presentation Mode is active and at least one card is revealed, **When** the user activates the quick Icebreaker button in the discreet floating presentation bar, **Then** the icebreaker spotlight appears cleanly over or above the presentation stage with high readability, allowing the group to pick another prompt, open the card, or dismiss the spotlight while remaining in Presentation Mode.
2. **Given** Presentation Mode is active and the user opens a revealed card's detail view and then zooms its artwork, **When** the user presses Escape repeatedly, **Then** the first Escape closes only the artwork zoom, the second Escape closes only the card detail view (returning to Presentation Mode), and the third Escape exits Presentation Mode.
3. **Given** an icebreaker prompt is highlighted on the table or inside a card detail view, **When** the user switches the interface language between Italian and English, **Then** the highlighted prompt text, card title, active lens label, and all icebreaker and presentation controls immediately update to the chosen language while preserving the exact selected card and prompt.

---

### Edge Cases

- **Spread with only face-down cards**: Both the table-level icebreaker button and the floating Presentation Mode icebreaker button are disabled until at least one card is revealed; concealed cards never leak into the icebreaker pool.
- **Mixed face-up and face-down spread**: Only prompts from currently revealed cards are eligible; as additional cards are revealed, their prompts automatically join the eligible pool for subsequent icebreaker picks.
- **Single-prompt pool boundary**: If a card or spread ever contains only one eligible prompt, activating the icebreaker selects and highlights that single prompt cleanly without hanging or throwing an error.
- **Redrawing, reordering, or resetting while an icebreaker is active**:
  - Redrawing the source card of an active table spotlight clears the spotlight so it never displays a question from a card no longer on the table.
  - Reordering cards preserves the active table spotlight and updates its displayed slot number (`01`–`05`) to match the card's new position.
  - Resetting the spread clears both the active icebreaker spotlight and its non-repetition history, and exits Presentation Mode if active.
- **Incoming shared link during active icebreaker or Presentation Mode**: Navigating to a shared reading link clears any active icebreaker spotlight and cycle history; if the hydrated spread is empty (for example after an invalid link notice), Presentation Mode exits automatically so controls remain visible.
- **Page reload & shareable links**: Presentation Mode and active icebreaker highlights are transient session UI states—reloading the page or opening a shared reading link always opens in standard interactive mode with no stale spotlight.
- **Reduced motion preference**: Entering or exiting Presentation Mode and highlighting an icebreaker prompt remain instant and readable without disorienting animation when the user prefers reduced motion.
- **Responsive viewports (320px mobile to wide desktop & tablet landscape)**: Presentation Mode adapts card count layouts (1, 2, 3, 4, or 5 drawn cards) without horizontal overflow, clipped card artwork, or overlapping floating controls, and preserves comfortable touch targets (at least 44×44 px) on touch screens.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The reading table MUST provide a clearly labeled "Random Icebreaker" control that selects and spotlights a single discussion prompt at random from the pool of all currently revealed cards in the spread.
- **FR-002**: The icebreaker pool MUST strictly exclude face-down (unrevealed) cards; when zero cards are revealed, the table-level and presentation-level icebreaker triggers MUST be disabled.
- **FR-003**: When a table-level icebreaker prompt is active, the interface MUST present a dedicated, readable spotlight displaying the chosen discussion question, the source card's slot position, numeral, localized title, and assigned narrative lens (if any), along with visual emphasis on the source card in the spread.
- **FR-004**: The table-level icebreaker spotlight MUST provide direct actions to: (a) pick another prompt, (b) open the source card's detail view with that same prompt highlighted, and (c) dismiss the spotlight.
- **FR-005**: The card detail view MUST provide a quick in-card "Random Icebreaker" button adjacent to the card's discussion prompts that selects and visually highlights one prompt belonging to the currently inspected card.
- **FR-006**: Both the table-level and card-level icebreaker pickers MUST avoid repeating already-shown prompts within their current eligible pool until all prompts in that pool have been shown; once exhausted, the cycle MUST reset while still avoiding an immediate back-to-back repeat whenever two or more prompts exist.
- **FR-007**: Switching the application language between Italian and English MUST preserve the currently highlighted prompt selection (same card and prompt position) and immediately render its text, card attribution, and UI labels in the selected language.
- **FR-008**: Mutating the spread MUST keep icebreaker state consistent: redrawing the spotlighted card or resetting the spread MUST clear the active spotlight; reordering cards MUST keep the spotlight anchored to the moved card with its updated slot number; stepping to another card or redrawing inside the card detail view MUST clear the in-card highlight.
- **FR-009**: The reading table MUST provide a clearly labeled Presentation Mode (Clean Table) toggle control that is enabled whenever at least one card is drawn and disabled when the spread is empty.
- **FR-010**: While Presentation Mode is active, the interface MUST hide the page header, deck control bar, footer, empty placeholder slots, and per-slot editing controls (reorder, redraw, and narrative lens selector bars), expanding the drawn cards to maximize viewport utilization while maintaining artwork aspect ratios and text legibility across 1-to-5 card spreads.
- **FR-011**: While Presentation Mode is active, cards MUST remain interactive: face-down cards can be clicked/tapped to reveal them on the table, revealed cards can be clicked/tapped to open their card detail view and artwork zoom, and any card with an assigned narrative lens MUST display that lens as a clean read-only badge.
- **FR-012**: While Presentation Mode is active, the interface MUST display a discreet, high-contrast floating control bar containing at minimum an Exit Presentation Mode button and—when at least one card is revealed—a quick Random Icebreaker trigger.
- **FR-013**: Pressing the Escape key MUST follow strict layered dismissal: closing an open artwork zoom first, then an open card detail view, and finally exiting Presentation Mode when no modal overlay is open, restoring keyboard focus to the Presentation Mode toggle upon exit.
- **FR-014**: Presentation Mode and active icebreaker state MUST remain transient (not persisted across reloads and not encoded into shared reading URLs), so new sessions and shared links always load in standard interactive mode.
- **FR-015**: All new controls, spotlights, badges, and status messages MUST be fully localized in Italian and English, keyboard-operable with visible focus indicators, screen-reader accessible with polite live announcements for newly picked icebreaker prompts and mode changes, WCAG AA contrast compliant, touch-friendly (at least 44×44 px touch targets on mobile/tablet), and respectful of user reduced-motion preferences.

### Key Entities

- **Icebreaker Prompt Selection**: A transient reference identifying a single spotlighted discussion question by its source card identity and prompt position within that card's prompt list, together with its display context (table spotlight or card detail highlight).
- **Icebreaker History Cycle**: A transient collection of already-presented prompt identifiers scoped to the active pool (spread-wide or single-card) used to prevent duplicate prompts until the pool is exhausted.
- **Presentation View State**: A transient table display mode toggling between the full interactive reading table and the maximized clean presentation layout.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users with at least one revealed card can surface a random discussion question from the table or inside a card detail view in a single click or tap (under 1 second from trigger to readable highlight).
- **SC-002**: Across consecutive icebreaker draws on any spread or card with 2 or more eligible prompts (N >= 2), 100% of the first N draws produce distinct prompts with zero repeats until the entire pool has been visited, and 0% of cycle resets repeat the immediately preceding prompt.
- **SC-003**: Zero prompts from face-down (unrevealed) cards ever appear in icebreaker selections across all spread combinations.
- **SC-004**: Activating Presentation Mode increases the visible card stage footprint by hiding all surrounding page chrome and editing bars while fitting 1-to-5 card spreads cleanly with zero horizontal overflow across desktop, tablet (iPad portrait/landscape), and mobile viewports.
- **SC-005**: Users can enter Presentation Mode, trigger an icebreaker, reveal a face-down card, inspect a card detail view, zoom artwork, and return to the standard table using either pointer/touch or keyboard alone, with 100% of interactive controls passing WCAG AA contrast and accessibility checks and meeting at least 44×44 px touch target sizes on mobile/tablet.
- **SC-006**: Switching between Italian and English with an active icebreaker prompt or presentation view updates 100% of visible labels and highlighted prompt content without losing the current selection or spread state.

## Assumptions

- Both table-level and card-level icebreaker triggers are included so the feature works smoothly both when nobody has opened a card yet and when the group is already reading a specific card.
- Presentation Mode maximizes the spread inside the current browser window without requiring system fullscreen permission prompts, ensuring consistent, reliable behavior across desktop, tablet (including iPad), mobile browsers, and shared-window video calls.
- Presentation Mode does not include card-editing actions (draw, shuffle, redraw, reorder, lens editing, share, copy, reset) so the table stays clean and safe from accidental taps when an iPad sits in the center of the table; exiting takes a single tap or Escape press whenever edits are needed.
- Existing cards each provide multiple localized discussion prompts in both Italian and English (3 prompts per Major Arcana card in the current deck), giving a pool of 3 prompts per card and up to 15 prompts across a full 5-card spread.
- Presentation Mode and icebreaker selections are ephemeral live-table tools and intentionally do not alter the shareable reading URL format or saved reading session payload.
