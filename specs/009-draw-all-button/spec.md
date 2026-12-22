# Feature Specification: Single "Draw All" Button Replacing Quick-Spread Presets

**Feature Branch**: `009-draw-all-button`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "Invece di \"Stesa Rapida\" ed il numero di carte, voglio solo un bottone \"Pesca Tutte\" che pesca tutte le carte rimanenti fino al limite"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Single "Pesca Tutte" / "Draw All" Button Filling Remaining Spread Slots (Priority: P1)

Instead of a row of quick-spread presets (`"Stesa rapida:"` followed by `"1 carta"` through `"5 carte"`), participants see a single, clean **"Pesca Tutte"** (**"Draw All"** in English) button in the reading command bar. Whether the reading table is completely empty (`0` cards) or already partially filled (`1` to `4` cards), clicking or tapping **"Pesca Tutte"** immediately draws all remaining unique cards needed to complete the 5-card spread—preserving every card already on the table untouched.

**Why this priority**: Replacing the multi-button quick-spread strip with one direct "Draw All" button simplifies the command bar and makes finishing a spread from any state (0 to 4 cards) effortless in a single tap.

**Independent Test**: Can be fully tested in Italian and English by confirming zero `"Stesa rapida"` / `"Quick spread"` label and zero `1–5` card-count preset buttons exist, clicking **"Pesca Tutte"** / **"Draw All"** from an empty table (filling slots `01`–`05` with 5 unique cards), and resetting then drawing 2 cards individually (with a narrative modifier on card 1) before clicking **"Pesca Tutte"** to verify only the 3 remaining slots (`03`–`05`) are filled with unique cards while slots `01`–`02` remain completely intact.

**Acceptance Scenarios**:

1. **Given** an empty reading table (`0` cards drawn) in Italian or English, **When** the user views the upper command bar, **Then** there is no `"Stesa rapida:"` / `"Quick spread:"` label and no `1`–`5` card-count preset buttons; instead a single enabled **"Pesca Tutte"** (IT) / **"Draw All"** (EN) button is displayed.
2. **Given** an empty reading table (`0` cards drawn), **When** the user activates **"Pesca Tutte"** / **"Draw All"**, **Then** 5 unique Major Arcana cards are drawn immediately into slots `01`–`05`, and both the **"Pesca Tutte"** button and the tabletop deck transition to their disabled/complete state.
3. **Given** a partially populated reading table (`1` to `4` cards already drawn, optionally with assigned narrative modifiers or mixed revealed/concealed states), **When** the user activates **"Pesca Tutte"** / **"Draw All"**, **Then** every already-drawn card keeps its exact identity, position, revealed state, and narrative modifier untouched while only the remaining open slots up to slot `05` are populated with unique new cards (zero duplicates).
4. **Given** a full reading table (`5` cards drawn), **When** the user views or attempts to activate **"Pesca Tutte"** / **"Draw All"**, **Then** the button is clearly disabled and cannot draw a 6th card; triggering **"Nuova Lettura"** / **"New Reading"** clears the spread and re-enables **"Pesca Tutte"** / **"Draw All"**.

---

### User Story 2 - Seamless Compatibility with Face-Down Dealing, Single Draws & Presentation Mode (Priority: P2)

The **"Pesca Tutte"** / **"Draw All"** action integrates harmoniously with every other reading table workflow: newly drawn cards honor the active **"Pesca coperte"** / **"Deal face-down"** setting without flipping already-drawn cards, single-card drawing via the tabletop deck or empty slots continues to work freely before using **"Pesca Tutte"**, and entering Presentation Mode hides the upper command bar cleanly as before.

**Why this priority**: Guarantees that simplifying the quick-deal UX does not break spoiler-safe group reveals, mixed manual-then-fill rituals, or clean-table presentation mode.

**Independent Test**: Can be fully tested by drawing 1 card face-up, toggling **"Pesca coperte"** on, clicking **"Pesca Tutte"** to confirm card 1 stays revealed while cards 2–5 land face-down (and **"Rivela tutte"** appears), verifying rapid repeated activations never draw more than 5 unique cards, and confirming Presentation Mode hides the command bar cleanly.

**Acceptance Scenarios**:

1. **Given** **"Pesca coperte"** / **"Deal face-down"** is enabled on an empty table, **When** the user clicks **"Pesca Tutte"** / **"Draw All"**, **Then** all 5 drawn cards land face-down (spoiler-safe) and the **"Rivela tutte"** / **"Reveal All"** button appears.
2. **Given** 2 cards are already drawn face-up and the user toggles **"Pesca coperte"** on, **When** the user clicks **"Pesca Tutte"** / **"Draw All"**, **Then** cards 1–2 remain face-up with their existing modifiers intact while only the newly drawn cards 3–5 land face-down.
3. **Given** a user opens the application from a shared reading link containing fewer than 5 cards (e.g., 2 or 3 cards), **When** the user clicks **"Pesca Tutte"** / **"Draw All"**, **Then** the remaining open slots are filled with unique cards up to 5 and the shared reading hash clears cleanly as an edited reading.

---

### User Story 3 - Responsive, Bilingual & Accessible Command Bar Simplification (Priority: P3)

Removing the 6-item quick-spread strip makes the upper command bar cleaner, more balanced, and easier to scan across desktop, tablet, and compact mobile viewports (`320px–1440px+`), while maintaining full Italian/English localization, WCAG AA color contrast, keyboard operability, polite screen-reader announcements, and comfortable mobile touch targets (`>= 44×44 px`).

**Why this priority**: Delivers the full ergonomic and aesthetic benefit of a simpler command bar across every device and assistive technology.

**Independent Test**: Can be fully tested across desktop, tablet, standard mobile, and compact mobile viewports in both Italian and English using keyboard navigation and automated accessibility checks, confirming zero WCAG AA violations, zero horizontal overflow, `>= 44×44 px` touch targets on mobile, and accurate live-region announcements after activating **"Pesca Tutte"** / **"Draw All"**.

**Acceptance Scenarios**:

1. **Given** desktop, tablet, or mobile viewports (`320px–1440px+`), **When** the user views the command bar in empty, partial, or full spread states, **Then** **"Pesca Tutte"** / **"Draw All"** aligns cleanly with the remaining quick commands with zero horizontal overflow and a touch target of at least `44×44 px` on mobile.
2. **Given** a screen-reader or keyboard user activates **"Pesca Tutte"** / **"Draw All"** in Italian or English, **When** the remaining cards are drawn, **Then** a clear localized announcement reports the completed spread state and all remaining interactive controls remain keyboard-accessible with visible focus indicators.
3. **Given** the user switches language between Italian and English in Settings, **When** they return to the reading table, **Then** the button label, accessible description, and live announcement immediately reflect **"Pesca Tutte"** (IT) or **"Draw All"** (EN).

---

### Edge Cases

- **Rapid repeated clicks on "Pesca Tutte" / "Draw All"**: Triggering the button multiple times in quick succession must be idempotent once 5 cards are on the table, never drawing a 6th card or introducing duplicate Arcana.
- **Exhausted deck pool after many redraws**: If a participant redraws cards repeatedly before clicking **"Pesca Tutte"** and the undrawn deck pool has fewer cards left than the remaining open slots, the system must cleanly recycle discarded cards not currently on the table so all remaining slots up to 5 fill with unique cards without duplicates or errors.
- **Only 1 slot remaining (`4` cards already drawn)**: Clicking **"Pesca Tutte"** / **"Draw All"** draws just the 1 remaining card into slot `05`, leaves slots `01`–`04` untouched, and disables the button.
- **Staggered animation scope**: When drawing remaining cards on a partially filled table (e.g., slots `03`–`05`), only the newly drawn cards animate into place while previously drawn cards (`01`–`02`) remain visually stable with zero re-flip or flicker.
- **Reduced motion preference (OS or Settings)**: Drawing remaining cards via **"Pesca Tutte"** respects both OS and in-app reduced-motion settings.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The `"Stesa rapida:"` / `"Quick spread:"` label and all five quick-spread count preset buttons (`1`–`5` cards) MUST be completely removed from the upper command bar and visual interface.
- **FR-002**: The upper command bar MUST display a single **"Pesca Tutte"** (IT) / **"Draw All"** (EN) button alongside the existing reading controls (deal face-down switch, conditional reveal all, random icebreaker, presentation mode, share, copy guide, and new reading).
- **FR-003**: Activating **"Pesca Tutte"** / **"Draw All"** MUST draw all remaining unique Major Arcana cards needed to reach the 5-card spread limit (`5 - currently drawn count`), working seamlessly from any state with `0`, `1`, `2`, `3`, or `4` cards already on the table.
- **FR-004**: Activating **"Pesca Tutte"** / **"Draw All"** on a partially filled spread MUST preserve every already-drawn card's identity, slot position, revealed/concealed state, and assigned narrative modifier completely unchanged, animating only the newly drawn cards into the remaining open slots.
- **FR-005**: Every newly drawn card added by **"Pesca Tutte"** / **"Draw All"** MUST respect the active **"Pesca coperte"** / **"Deal face-down"** setting and guarantee zero duplicate cards across the 5-card spread (recycling discarded non-table cards if the remaining pool runs low).
- **FR-006**: When all 5 slots are filled, the **"Pesca Tutte"** / **"Draw All"** button MUST transition to a disabled state (remaining anchored in place without jarring toolbar layout shift) and re-enable immediately once **"Nuova Lettura"** / **"New Reading"** clears the table.
- **FR-007**: Single-card drawing by clicking/tapping the tabletop deck stack or any empty spread slot (`01`–`05`) MUST remain fully functional both before and as an alternative to **"Pesca Tutte"** / **"Draw All"**.
- **FR-008**: Activating **"Pesca Tutte"** / **"Draw All"** MUST emit a clear localized polite screen-reader announcement (reflecting whether cards were dealt revealed or face-down) and clear any active incoming shared-link URL state cleanly as an edited reading.
- **FR-009**: The **"Pesca Tutte"** / **"Draw All"** button and streamlined command bar MUST be fully bilingual (IT/EN), keyboard-operable, WCAG AA contrast compliant, hidden during Presentation Mode, maintain at least `44×44 px` touch targets on mobile viewports, and introduce zero horizontal overflow across viewports from `320px` to `1440px+`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Zero `"Stesa rapida"` / `"Quick spread"` labels and zero `1`–`5` card-count preset buttons exist anywhere in the interface in either Italian or English; exactly one **"Pesca Tutte"** (IT) / **"Draw All"** (EN) button replaces them in the upper command bar.
- **SC-002**: Activating **"Pesca Tutte"** / **"Draw All"** from any initial count (`0`, `1`, `2`, `3`, or `4` cards) consistently completes the spread to exactly 5 unique cards while preserving 100% of previously drawn cards, modifiers, and revealed states.
- **SC-003**: Removing the 6-element quick-spread preset row reduces the command bar to a single cohesive control row on desktop/tablet and a compact layout on mobile with `>= 44×44 px` touch targets, 0 horizontal overflow across `320px–1440px+`, and 0 WCAG AA accessibility violations.

## Assumptions

- The Italian button label is **"Pesca Tutte"** (directly matching the user's request) and the English equivalent is **"Draw All"**.
- Keeping **"Pesca Tutte"** / **"Draw All"** visible in a disabled state once all 5 cards are drawn (rather than unmounting it) avoids toolbar layout jumps when finishing a spread and matches the consistent disabled-state behavior of the adjacent **"Spunto casuale"** and **"Modalità Presentazione"** buttons.
- When drawing remaining cards while **"Pesca coperte"** / **"Deal face-down"** is active, newly drawn cards land face-down while any cards already revealed on the table stay revealed.
- No persisted storage schema or shareable URL format changes are required because drawing remaining cards produces the exact same 5-card spread state as drawing sequentially up to the 5-card limit.
