# Feature Specification: Shareable Reading Link & Tactile Table Ritual

**Feature Branch**: `004-shareable-url-table-ritual`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "implementiamo URL condivisibile e 1. Rituale & UX sul Tavolo (più tattile e immediata). Poi discuteremo degli altri punti molto molto interessanti"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Share & Reopen an Exact Reading via Link (Priority: P1)

A book club host prepares a 3-to-5 card spread (with optional narrative modifiers and preferred language) before or during a meeting, copies a shareable link with one click, and sends it to the group chat. Any member who opens that link sees the exact same cards in the exact same order, with the same narrative modifiers, concealed/revealed states, and language—without needing an account or backend server.

**Why this priority**: A shareable link turns Book Club Tarot from a single-screen tool into a collaborative ritual for both in-person and remote book clubs. It delivers immediate standalone group value with minimal friction.

**Independent Test**: Can be fully tested by drawing a multi-card spread with modifiers, clicking the share action to copy the link, opening that link in a fresh browser session (and in a session with an existing different reading), and verifying the exact spread, order, modifiers, reveal states, and language are restored.

**Acceptance Scenarios**:

1. **Given** a reading with at least one card on the table (with or without narrative modifiers, in either Italian or English), **When** the user activates the "Share Spread" action, **Then** a compact shareable link representing the exact current spread is copied to the clipboard and a clear confirmation message is shown.
2. **Given** clipboard access is blocked by the user's device or browser, **When** the user activates the "Share Spread" action, **Then** a manual-copy dialog presents the full shareable link pre-selected or ready to select and copy without losing the current reading.
3. **Given** a valid shareable link containing cards, order, modifiers, reveal states, and language, **When** another reader opens that link, **Then** the application opens directly to that exact spread, replacing any stale locally saved session from a previous reading.
4. **Given** a reader opened a shared link and then modifies the table (for example, draws another card, reveals a face-down card, swaps a modifier, or starts a new reading), **When** the reader refreshes the page, **Then** their latest edits persist rather than snapping back to the original shared link.
5. **Given** an empty table with zero cards drawn, **When** the user views the table controls, **Then** the "Share Spread" action is not offered (or disabled) until at least one card is on the table.

---

### User Story 2 - Draw Directly from Empty Spread Slots (Priority: P2)

Instead of always reaching back to the deck pile—especially on mobile screens where the spread occupies most of the viewport—a reader taps or activates any empty spread slot (`01`–`05`) to draw the next card onto the table.

**Why this priority**: Making empty slots directly interactive removes friction on every single reading and immediately makes the table feel responsive and tactile.

**Independent Test**: Can be fully tested by starting with an empty or partially filled table, clicking or keyboard-activating an empty slot, and confirming a fresh card is drawn into the next open sequential position (`01` through `05`) until the spread is full.

**Acceptance Scenarios**:

1. **Given** a table with fewer than five cards drawn, **When** the user clicks or presses Enter/Space on any empty slot, **Then** a new card is drawn from the remaining deck and placed into the next sequential open slot (`01`–`05`).
2. **Given** an empty slot on the table, **When** the user hovers over or focuses it, **Then** clear visual feedback and an inviting action cue indicate that activating the slot will draw a card.
3. **Given** a full 5-card spread, **When** all five slots are filled, **Then** no empty interactive slot placeholders remain on the table.

---

### User Story 3 - Concealed Deal & Progressive One-by-One Reveal (Priority: P3)

A book club host wants to build suspense during a live or video-call evening. They enable "Deal face-down" mode, deal a 3- or 5-card spread where all cards land face-down on the table, and then tap each card one by one as the discussion moves forward. They can also reveal all remaining face-down cards at once when desired.

**Why this priority**: Progressive reveal directly elevates the social rhythm of a book club discussion and pairs naturally with the shareable link (the host can share a concealed spread so members don't spoil upcoming cards ahead of time).

**Independent Test**: Can be fully tested by enabling face-down mode, dealing multiple cards, confirming identities and modifiers remain hidden until individually tapped to flip, verifying "Reveal all" flips remaining concealed cards, and confirming the copied discussion guide never leaks unrevealed cards.

**Acceptance Scenarios**:

1. **Given** an empty or active table with "Deal face-down" mode enabled, **When** the user draws a single card or triggers a quick spread (1–5 cards), **Then** the newly dealt card(s) appear face-down on the table showing only the ornate card back and a clear "Tap to reveal" cue, without disclosing the card's title, artwork, or narrative details.
2. **Given** a face-down card on the table, **When** the user clicks or keyboard-activates that card, **Then** it flips smoothly face-up to reveal its artwork and title, and a screen-reader announcement confirms the revealed card; subsequent clicks on that revealed card open the card detail dialog as usual.
3. **Given** one or more face-down cards are on the table, **When** the user activates the "Reveal all" action, **Then** all remaining face-down cards flip face-up in a brief staggered sequence.
4. **Given** a reading containing at least one face-down card, **When** the user copies the discussion guide, **Then** unrevealed cards are never spoiled (only revealed cards appear in the guide, and if no cards are revealed yet, the copy guide action informs the user or remains unavailable until a card is revealed).
5. **Given** the default initial state of the application, **When** a user draws cards without toggling face-down mode, **Then** cards continue to deal and flip face-up immediately, preserving existing default behavior.

---

### User Story 4 - Replace a Single Card ("Redraw / Mulligan") (Priority: P4)

During a reading, one drawn card doesn't resonate with the book being discussed. Rather than resetting the entire spread and losing the other great cards, the reader replaces just that single card with a fresh draw from the remaining deck.

**Why this priority**: Keeps momentum alive during real book club conversations when a single archetype feels off-topic, without throwing away the rest of the spread.

**Independent Test**: Can be fully tested by drawing a spread, assigning a modifier to one card, triggering "Redraw" on that card (from the table slot or from inside the card detail view), and verifying only that slot changes to a different card not currently on the table while all other slots and the slot's modifier remain intact.

**Acceptance Scenarios**:

1. **Given** a revealed card on the table (with or without an assigned narrative modifier), **When** the user triggers "Redraw card" for that slot, **Then** that slot receives a different card not currently on the table, the other slots remain untouched, and any narrative modifier attached to that slot is preserved.
2. **Given** the user is viewing a card inside the card detail dialog, **When** they trigger "Redraw card" from the detail dialog, **Then** the slot is replaced with a fresh card and the detail dialog updates seamlessly to display the newly drawn card in that same position.
3. **Given** a card is replaced via "Redraw", **When** the user continues drawing or redrawing during the same reading, **Then** the just-replaced card does not immediately reappear on the very next draw; if the remaining unused deck is ever exhausted by repeated redraws, previously discarded cards not currently on the table are reshuffled automatically so redraw always succeeds.
4. **Given** a face-down (unrevealed) card on the table, **When** the user looks at its slot, **Then** the redraw action is hidden until the card has been revealed (preventing accidental blind replacement).

---

### User Story 5 - Reorder Drawn Cards Across Slots (Priority: P5)

Once several cards are on the table, the group decides that card `03` fits better as the opening theme (`01`) and card `01` belongs at the climax (`03`). Readers can reorder cards across slots using either drag-and-drop or accessible step controls ("Move left" / "Move right").

**Why this priority**: Gives the group creative control over the narrative arc of their spread and ensures the copied discussion guide and shared link reflect the final storytelling sequence.

**Independent Test**: Can be fully tested by drawing at least two cards (including one with a modifier and/or one face-down), reordering them via move controls and via drag-and-drop, and verifying that card, modifier, and reveal state travel together, slot numbers stay `01`–`0N`, and the exported guide and shared link match the new order.

**Acceptance Scenarios**:

1. **Given** two or more cards on the table, **When** the user drags a drawn card onto another filled slot (or uses the "Move earlier" / "Move later" controls on a slot), **Then** the cards reorder smoothly so the moved card occupies the target position, bringing its narrative modifier and revealed/face-down state with it.
2. **Given** cards have been reordered, **When** the user opens a card detail view, steps Previous/Next, copies the discussion guide, or copies a shareable link, **Then** all four surfaces reflect the updated slot order `01`–`0N`.
3. **Given** a card is in slot `01` (first) or in the last filled slot, **When** viewing its move controls, **Then** moving past the start or past the last filled slot is cleanly unavailable, and moving via keyboard keeps focus clear and announces the new position to screen readers.
4. **Given** only one card is drawn on the table, **When** viewing that card, **Then** reorder controls are hidden to keep the table uncluttered.

---

### User Story 6 - Tactile Deck Shuffle Feedback on New Reading (Priority: P6)

When the group finishes a round and clicks "New Reading", the deck pile performs a brief, satisfying shuffle choreography that visually confirms the 22 Arcana have been freshly mixed, without blocking the reader from immediately drawing again.

**Why this priority**: Elevates the tactile ritual and emotional polish of the table while keeping interactions snappy and accessible.

**Independent Test**: Can be fully tested by drawing cards, clicking "New Reading", observing the shuffle motion on the deck stack, confirming that clicking Draw immediately during the shuffle still draws a card without delay, and verifying reduced-motion users receive calm non-motion feedback.

**Acceptance Scenarios**:

1. **Given** an active reading on the table, **When** the user clicks "New Reading", **Then** the spread clears, the deck reshuffles, and the deck stack plays a brief tactile shuffle animation (under 0.6 seconds).
2. **Given** the deck shuffle animation is currently playing, **When** the user immediately clicks Draw or an empty slot, **Then** input is never blocked and the new card is dealt right away.
3. **Given** the user has enabled reduced motion preferences on their device, **When** they click "New Reading", **Then** lateral/rotational deck motion is suppressed in favor of a subtle, instant confirmation state and screen-reader announcement.

---

### Edge Cases

- **Malformed or tampered shareable links**: Opening a link with unrecognized card identifiers, duplicate card identifiers, more than 5 cards, invalid modifier names, or broken encoding must never crash, duplicate cards, or lock the table; the app recovers cleanly (preserving any valid deduplicated prefix or falling back to a fresh empty table) and displays a brief, friendly notice explaining that the shared link could not be fully loaded.
- **Repeated shareable link opens & browser navigation**: Normal actions on the table (drawing, revealing, reordering, redrawing, changing modifiers) must never spam the browser's Back/Forward history stack so pressing Back leaves the app cleanly as expected.
- **Redrawing while detail dialog is open with lightbox or navigation**: Redrawing a card from inside the detail dialog updates the displayed card cleanly without closing the dialog or losing focus; the user can immediately inspect, zoom, or navigate Prev/Next across the spread.
- **Face-down cards and detail navigation**: Stepping Previous/Next inside the card detail dialog must only cycle through currently revealed cards (never silently revealing or showing the text of a card that is still face-down on the table).
- **Drag-and-drop onto empty slots or outside the spread**: Dropping a dragged card outside the filled slots cancels cleanly with no state corruption, no duplicate cards, and no broken visual state.
- **Mobile & touch ergonomics**: All new interactive controls (empty slot tap target, reveal tap, share button, redraw action, move earlier/later buttons, face-down toggle) must remain cleanly tappable (minimum 44×44 px touch target) across desktop, tablet, and narrow mobile screens without crowding the card artwork or causing horizontal overflow.
- **Bilingual parity (IT & EN)**: Every new label, button, tooltip/cue, confirmation banner, error notice, and screen-reader announcement must exist in both Italian and English and switch instantaneously when the user toggles language, without losing face-down states or re-animating cards.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a "Share Spread" action whenever at least one card is on the table that encodes the complete current reading—ordered drawn cards, attached narrative modifiers, revealed/face-down state per card, and active language—into a compact, self-contained shareable web link requiring no backend service.
- **FR-002**: Activating "Share Spread" MUST copy the shareable link to the clipboard and show a clear bilingual confirmation notice; if clipboard access is unavailable or denied, the system MUST open a manual-copy fallback dialog with the link ready to select and copy.
- **FR-003**: Opening the application via a valid shareable link MUST load that exact reading (cards, order, modifiers, reveal states, and language), taking precedence over any previously saved local reading session.
- **FR-004**: Any subsequent user mutation after loading a shared link MUST persist as the active reading and clear/supersede the incoming share parameter so refreshing the page preserves the user's latest edits rather than reverting to the original link.
- **FR-005**: Opening an invalid, corrupted, duplicate-card, or out-of-range shareable link MUST fail gracefully without crashing or rendering duplicate/invalid cards, recovering to a valid reading state and displaying a clear bilingual notice.
- **FR-006**: Routine table interactions (draw, quick-deal, reveal, redraw, reorder, modifier change, reset, locale switch) MUST NOT pollute browser Back/Forward history.
- **FR-007**: Empty spread slots (`01`–`05`) MUST function as accessible interactive triggers that draw the next card into the next open sequential slot when clicked or activated by keyboard (Enter/Space), with distinct hover/focus visual feedback and clear bilingual labels.
- **FR-008**: System MUST provide an optional "Deal face-down" toggle (off by default) in the reading controls. When enabled, newly drawn or quick-dealt cards MUST land face-down showing only the card back and a clear reveal cue.
- **FR-009**: Activating a face-down card MUST flip it face-up to reveal its artwork, title, and modifier controls, announce the reveal to screen readers, and persist its revealed state locally and in shareable links. Activating an already-revealed card MUST continue to open its detail dialog.
- **FR-010**: Whenever at least one face-down card is on the table, the system MUST provide a "Reveal all" action that flips all remaining face-down cards face-up.
- **FR-011**: Unrevealed (face-down) cards MUST NOT be spoiled by the "Copy Discussion Guide" export or by Previous/Next navigation inside the card detail dialog; only revealed cards are included in the guide and detail stepping.
- **FR-012**: System MUST allow users to replace ("Redraw") any single revealed card from both its table slot controls and its card detail dialog, drawing a fresh card not currently on the table while keeping all other slots and the replaced slot's narrative modifier intact.
- **FR-013**: Redrawing a card MUST avoid immediately re-drawing the just-replaced card and MUST automatically recycle previously discarded non-table cards if the remaining pool ever becomes empty, so single-card redraw never dead-ends.
- **FR-014**: System MUST allow users to reorder drawn cards whenever two or more cards are on the table, supporting both pointer drag-and-drop and accessible keyboard/button move controls ("Move earlier" / "Move later"), moving each card together with its narrative modifier and revealed/face-down state.
- **FR-015**: Reordering cards MUST preserve contiguous slot numbering (`01`–`0N`), keep the card detail dialog, discussion guide export, and shareable link synchronized with the new order, and announce position changes to screen readers.
- **FR-016**: Starting a "New Reading" MUST play a brief, non-blocking tactile shuffle animation on the deck stack (under 600 ms) that immediately yields to any new draw interaction and degrades gracefully when the user prefers reduced motion.
- **FR-017**: All new interactive elements and states MUST meet WCAG AA contrast requirements, maintain full keyboard accessibility with visible focus indicators, enforce minimum 44×44 px touch targets on mobile viewports, and preserve existing backward compatibility with previously saved local readings.

### Key Entities

- **Reading Session**: The active reading on the table, consisting of the selected language, an ordered list of up to 5 drawn slots, the remaining undrawn card pool, the face-down deal preference, and any active detail/dialog state.
- **Drawn Slot**: A single occupied position (`01`–`05`) on the table holding one unique Major Arcana card, an optional narrative modifier, and a visibility state (`revealed` or `face-down`).
- **Shareable Reading Payload**: A compact, versioned, URL-safe representation of a reading's language, ordered drawn cards, optional per-slot modifiers, and per-slot visibility states that can be deterministically encoded and safely validated on decode.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can copy a shareable link for a 5-card spread with modifiers and reopen the identical reading (100% fidelity across card order, modifiers, reveal states, and language) in a separate session in under 5 seconds.
- **SC-002**: 100% of malformed, corrupted, or duplicate-card shareable links recover cleanly to a valid, interactive table with zero unhandled errors and zero duplicate cards rendered.
- **SC-003**: Users can draw a card directly by tapping any empty slot, reveal a face-down card with a single tap/keystroke, redraw a single card without resetting the spread, and move a card to a new slot position in 1–2 interactions across both desktop and mobile viewports.
- **SC-004**: Zero spoilers leak from face-down cards: 100% of face-down cards remain absent from the copied discussion guide and detail Previous/Next stepping until explicitly revealed.
- **SC-005**: The deck shuffle feedback completes in under 600 ms, never delays a subsequent draw click, and respects reduced-motion preferences with zero disruptive movement.
- **SC-006**: Every new control and state passes automated accessibility checks (zero WCAG AA violations), supports complete keyboard-only operation, maintains at least 44×44 px touch targets on mobile viewports, and achieves 100% bilingual parity in Italian and English.

## Assumptions

- **Zero backend architecture**: Shareable links remain strictly client-side and self-contained in the URL, keeping the application deployable as a purely static site with no database or link-shortener service.
- **Sequential slot filling**: Clicking any empty slot (`01`–`05`) fills the next open sequential position (`01`, then `02`, etc.) rather than leaving empty gaps between drawn cards, preserving clean `01`–`0N` numbering and natural narrative reading order.
- **Default face-up behavior**: "Deal face-down" defaults to off so first-time and returning users keep the immediate reveal experience unless they opt into suspenseful progressive reveal.
- **Modifier preservation on redraw**: When replacing a single card via "Redraw", keeping the slot's existing narrative modifier (if any) matches how book clubs use a slot lens ("we want a different archetype for Turning Point").
- **Persisted session compatibility**: Readings saved in a user's browser before this feature (without explicit per-card visibility state) seamlessly default all previously drawn cards to revealed.
- **Out of scope for this increment**: Thematic spread templates, reversed/upside-down card interpretations, per-hint checkboxes, book title notes, Arcana gallery/manual card picker, reading history archive, PNG postcard export, and audio effects are explicitly deferred to future iterations as requested by the user.
