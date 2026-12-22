# Feature Specification: Tabletop Left-Side Deck & Streamlined Quick Commands

**Feature Branch**: `006-table-deck-layout`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "miglioriamo l'UX. Vorrei il mazzo alla SX della visualizzazione, vicino agli slot delle carte in modo più naturae e non nel pannello di controllo superiore. Per pescare una carta basta cliccare sul mazzo. RImane comunque il menu dei comandi veloci. RImuovi il commento \"1 di 5 carta pescata\""

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Natural Tabletop Deck Placed to the Left of the Spread (Priority: P1)

When opening the reading table, participants see the physical tarot deck positioned naturally on the left side right beside the five card slots, just like placing a real deck next to a spread on a table. To draw the next card, users simply click or tap directly on the deck stack rather than hunting for a separate "Draw a Card" button inside an upper control panel.

**Why this priority**: Repositioning the deck onto the reading table beside the spread and making direct deck interaction the primary way to draw is the centerpiece of this UX improvement.

**Independent Test**: Can be fully tested by loading the reading table on desktop, tablet, and mobile viewports, confirming the tarot deck appears alongside the spread slots (to the left on wide screens) outside the top quick-commands bar, clicking/tapping the deck up to 5 times to populate slots 01–05, verifying the deck indicates when the 5-card spread is complete and disables further draws, and confirming the shuffle visual feedback plays on the tabletop deck when starting a new reading.

**Acceptance Scenarios**:

1. **Given** a standard desktop or landscape-tablet viewport, **When** the user views the reading table, **Then** the interactive tarot deck stack appears directly to the left of the card spread slots as part of the table area, and is no longer inside the upper control panel.
2. **Given** a reading table with fewer than 5 drawn cards, **When** the user clicks or taps directly on the tarot deck stack, **Then** the next card is drawn into the next available slot (respecting the current face-down dealing setting), with clear visual hover/press feedback and a concise interactive cue on or beneath the deck.
3. **Given** a reading table with all 5 slots already filled, **When** the user views or attempts to activate the tarot deck stack, **Then** the deck enters a clear disabled/complete state that prevents drawing a 6th card while remaining visually balanced next to the spread.
4. **Given** the user clicks "New Reading" to clear the spread, **When** the deck reshuffles, **Then** the non-blocking shuffle animation plays directly on the tabletop deck stack on the left of the spread.

---

### User Story 2 - Streamlined Quick-Commands Bar Without Drawn Counter or Redundant Draw Button (Priority: P2)

Above the reading table, a sleek, compact quick-commands bar retains all fast reading actions (quick-deal 1–5 cards, deal face-down switch, reveal all, random icebreaker, presentation mode, share spread, copy discussion guide, new reading, and status notices) while removing the visual clutter of the old deck image, the redundant "Draw a Card" button, and the `"1 di 5 carta pescata"` / `"1 of 5 card drawn"` counter text.

**Why this priority**: Removing redundant controls and counter copy frees vertical space so the reading table and tarot artwork sit higher and cleaner in the viewport while preserving every existing shortcut.

**Independent Test**: Can be fully tested by loading an empty table and a populated table in both Italian and English, verifying that no `"X di 5 carte pescate"` / `"X of 5 cards drawn"` counter text and no separate "Draw a Card" button appear anywhere in the upper quick-commands bar, while all quick-deal presets and utility commands remain visible, accessible, and fully functional.

**Acceptance Scenarios**:

1. **Given** the reading table in either Italian or English with 0 to 5 drawn cards, **When** the user inspects the page, **Then** the `"X di 5 carta/carte pescate"` / `"X of 5 card/cards drawn"` counter text is completely absent from the visual interface.
2. **Given** the reading table in either Italian or English, **When** the user inspects the upper quick-commands bar, **Then** there is no separate "Draw a Card" button and no deck thumbnail inside the upper bar, while quick-deal presets (when empty), the "Deal face-down" toggle, "Random Icebreaker", "Presentation Mode", and spread actions ("Reveal All", "Share Spread", "Copy Discussion Guide", "New Reading") remain cleanly accessible.
3. **Given** an empty reading table, **When** the user selects any quick-deal preset (1 to 5 cards) from the quick-commands bar, **Then** that exact number of cards is dealt immediately into the spread slots beside the deck and the quick-deal preset row hides while cards are on the table.

---

### User Story 3 - Responsive Tabletop Alignment & Presentation Mode Compatibility (Priority: P3)

Across every screen size—from compact phones to portrait/landscape tablets and wide desktops—the tabletop deck and spread slots adapt gracefully with zero horizontal overflow, touch-friendly sizing, and harmonious alignment. When entering Presentation Mode (Clean Table), both the upper quick-commands bar and the tabletop deck hide so the drawn cards maximize cleanly across the entire stage.

**Why this priority**: Ensures the new side-by-side layout delights users on every device without regressing mobile ergonomics, accessibility, or Presentation Mode.

**Independent Test**: Can be fully tested across wide desktop, tablet, standard mobile, and compact mobile viewports by verifying zero horizontal overflow, clean deck-to-spread proportions, full keyboard and screen-reader operability, and confirming that toggling Presentation Mode hides both the quick-commands bar and the tabletop deck stack cleanly.

**Acceptance Scenarios**:

1. **Given** a narrow mobile viewport where side-by-side placement of the deck and spread would cramp card legibility, **When** the user views the reading table, **Then** the deck transitions cleanly into a compact tabletop position above the spread slots with zero horizontal overflow and comfortable touch targets (at least 44×44 px).
2. **Given** a reading with 1 to 5 drawn cards, **When** the user activates Presentation Mode from the quick-commands bar, **Then** both the quick-commands bar and the tabletop deck stack are hidden so only the drawn cards (plus the discreet floating presentation bar) occupy the stage; exiting Presentation Mode restores both the quick-commands bar and the left-side tabletop deck.
3. **Given** a keyboard or screen-reader user navigating the reading table, **When** they move focus from the quick-commands bar to the reading table, **Then** the tarot deck is directly focusable with a clear visible focus outline and descriptive localized label in Italian and English, and drawing cards continues to emit polite screen-reader announcements.

---

### Edge Cases

- **Tapping empty slots directly**: Clicking/tapping an empty spread slot (`01`–`05`) MUST continue to draw the next card just like clicking the tabletop deck, preserving tactile flexibility.
- **Icebreaker spotlight active**: When the table-level Icebreaker Spotlight appears, it MUST display cleanly between the quick-commands bar and the tabletop (deck + spread) without misaligning the left-side deck relative to the card slots.
- **All 5 cards drawn (full spread)**: The tabletop deck MUST remain in its slot beside the spread (preventing jarring layout shift) while clearly indicating completion and disabling further draws until "New Reading" is triggered.
- **Mixed revealed & face-down cards with slot controls**: When drawn cards display reorder/redraw buttons and narrative lens selectors underneath, the left-side deck MUST stay cleanly aligned with the top of the card artwork row rather than stretching awkwardly to match lower toolbars.
- **Reduced motion preference**: Hover lift, press feedback, and shuffle animations on the tabletop deck MUST respect user reduced-motion preferences.
- **Bilingual switching (IT ↔ EN)**: Switching languages MUST immediately update the deck's visible cue, accessible label, and all quick-command labels while preserving the current spread.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The interactive tarot deck stack MUST be positioned within the reading table area directly to the left of the spread card slots on desktop and wide tablet viewports, outside the upper quick-commands bar.
- **FR-002**: Clicking, tapping, or activating the tabletop tarot deck stack via keyboard MUST draw the next card into the next open slot (up to the 5-card limit), respecting the active "Deal face-down" setting.
- **FR-003**: The tabletop tarot deck MUST display a concise, localized interactive cue (e.g., "Tap to draw" / "Tocca per pescare" when draws remain, and a clear complete/full cue when 5 cards are drawn) so users immediately understand they can click the deck to draw.
- **FR-004**: When 5 cards have been drawn, the tabletop tarot deck MUST transition to a disabled state preventing additional draws while staying anchored in place without causing layout shift.
- **FR-005**: The redundant separate "Draw a Card" primary button MUST be removed from the upper quick-commands bar so drawing single cards happens directly via the tabletop deck (or by tapping any empty spread slot).
- **FR-006**: The visible drawn-card counter text (`"0 di 5 carte pescate"`, `"1 di 5 carta pescata"`, `"0 of 5 cards drawn"`, `"1 of 5 card drawn"`, etc.) MUST be completely removed from the visual interface in both Italian and English.
- **FR-007**: The upper quick-commands bar MUST remain visible above the reading table in standard mode and retain all quick commands: quick-deal presets (`1`–`5` cards when spread is empty), "Deal face-down" toggle switch, "Reveal All" (when face-down cards exist), "Random Icebreaker", "Presentation Mode" toggle, spread actions ("Share Spread", "Copy Discussion Guide", "New Reading" when at least one card is drawn), and copy/share/recovery status banners.
- **FR-008**: Triggering "New Reading" MUST play the non-blocking shuffle visual feedback directly on the tabletop deck stack (respecting user reduced-motion preferences).
- **FR-009**: On narrow viewports (mobile), the tabletop deck MUST adapt responsively above the spread slots with zero horizontal overflow and comfortable touch targets (at least 44×44 px) on all interactive controls.
- **FR-010**: In Presentation Mode (Clean Table), both the upper quick-commands bar and the tabletop deck stack MUST be hidden so drawn cards maximize across the stage, and both MUST reappear cleanly upon exiting Presentation Mode.
- **FR-011**: All updated deck cues, quick-command controls, focus outlines, contrast ratios, and polite screen-reader announcements MUST remain fully bilingual (Italian and English), keyboard-operable, and WCAG AA compliant.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On desktop and wide tablet viewports, the tarot deck stack sits directly to the left of slot 01 inside the reading table area, aligned visually with the card row, with 0 deck elements remaining inside the upper quick-commands bar.
- **SC-002**: Users can draw a full 5-card spread solely by clicking/tapping the tabletop deck stack (or using quick-deal presets), with 0 redundant "Draw a Card" buttons and 0 visible `"X di 5 carta/carte pescate"` / `"X of 5 card/cards drawn"` counter labels anywhere on the page in either language.
- **SC-003**: Moving the deck beside the spread and compacting the upper quick-commands bar reduces the vertical height of the upper control panel so the spread cards sit closer to the top of the viewport on desktop and tablet screens without horizontal overflow across 320px–1440px+ viewports.
- **SC-004**: 100% of existing quick-command flows (quick-deal 1–5, face-down toggle, reveal all, random icebreaker, presentation mode, share link, copy guide, new reading, empty-slot draw, card detail & artwork zoom) remain fully functional and pass all automated accessibility (WCAG AA) and touch-target (>=44×44 px on mobile) checks.

## Assumptions

- Tapping any empty spread slot (`01`–`05`) remains an alternative way to draw the next card alongside clicking the left-side tabletop deck.
- Removing the visible `"1 di 5 carta pescata"` counter removes the visual counter element while keeping non-visual screen-reader live announcements when drawing or dealing cards so assistive technology users still receive clear feedback.
- The deck stack on the left of the spread uses proportions harmonious with the tarot cards (`5:8` aspect ratio) and aligns with the card row header/top edge so the table reads as one cohesive spread of deck + 5 slots.
- Because the user asked to keep the quick-commands menu without the redundant single-draw button and counter, the upper quick-commands panel can adopt a sleeker, tighter horizontal layout without the old left-hand deck column.
