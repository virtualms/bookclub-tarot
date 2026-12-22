# Feature Specification: Full-Artwork Card Zoom in Detail View

**Feature Branch**: `feat/react-porting`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "vorrei rendere possibile all'utente ingrandire con un click la carta quando la apre per dettagli, in modo tale da vedere l'immagine nella sua interezza"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Open and Dismiss Full-Artwork Card View on Click (Priority: P1)

A book club participant opens a drawn tarot card to read its literary interpretation
and discussion hints and wants to admire the full tarot illustration closely. The card
artwork shown inside the detail view displays a clear visual cue that it can be
enlarged. With a single click (or keyboard activation) on the card image, a full-viewport
lightbox opens presenting the complete card illustration in its entirety—uncropped,
undistorted, and free of decorative overlays that obscure the artwork. When the user
dismisses the enlarged view (via the close control, clicking outside the artwork,
clicking the artwork again, or pressing Escape), they return directly to the card's
detail view with focus restored to the card artwork control.

**Why this priority**: Viewing the full card illustration with one click from the card
detail surface is the exact user-requested capability and delivers immediate visual
delight for book club discussions.

**Independent Test**: Can be fully tested by drawing a card, opening its detail view,
clicking the card image to verify the full uncropped illustration opens at maximum
viewport-safe size, and dismissing via close button, backdrop click, or Escape key to
verify returning cleanly to the card detail view without closing it.

**Acceptance Scenarios**:

1. **Given** a user has opened a card's detail view, **When** they look at or hover/focus
   the card artwork, **Then** a clear visual affordance and localized accessible label
   indicate that activating the artwork enlarges it to full view.
2. **Given** the card detail view is open, **When** the user clicks or keyboard-activates
   the card artwork, **Then** an enlarged full-artwork view opens displaying 100% of the
   card illustration in its natural aspect ratio without cropping, distortion, or
   obstructing text/frame overlays, accompanied by the card's numeral and title.
3. **Given** the enlarged full-artwork view is open, **When** the user activates the
   close control, clicks outside the enlarged image, or presses the Escape key, **Then**
   only the enlarged view closes—returning the user to the still-open card detail view
   with keyboard focus restored to the card artwork trigger.

---

### User Story 2 - Navigate Drawn Cards & Bilingual Clarity in Enlarged View (Priority: P2)

During a multi-card reading (2 to 5 drawn cards), a book club group inspecting one
enlarged card may want to compare the full illustrations of the other drawn cards
without repeatedly closing and reopening the lightbox. While the enlarged view is open,
users can step directly to the previous or next drawn card using dedicated controls or
keyboard arrow keys, keeping the underlying card detail view synchronized with the
card currently being viewed. All visual cues, labels, and captions automatically match
the active language (Italian by default, or English).

**Why this priority**: Multi-card spreads are the primary reading format; stepping
between enlarged artworks directly makes group artwork inspection effortless while
preserving the app's bilingual identity.

**Independent Test**: Can be fully tested by dealing a 3-card spread, opening card 1's
detail view, enlarging its artwork, stepping forward and backward through cards 2 and 3
via controls and arrow keys, closing the enlarged view to confirm the detail view is
now on the last inspected card, and verifying all labels in both Italian and English.

**Acceptance Scenarios**:

1. **Given** multiple cards are drawn and the enlarged full-artwork view is open,
   **When** the user activates the previous or next control (or presses Left/Right arrow
   keys), **Then** the enlarged view smoothly updates to show the adjacent drawn card's
   complete illustration, numeral, title, and position indicator (e.g., `2 di 3` / `2 of
   3`).
2. **Given** the user stepped to a different drawn card while inside the enlarged view,
   **When** they close the enlarged view, **Then** the underlying card detail view
   displays that same card's description and discussion hints, and focus returns to its
   artwork trigger.
3. **Given** only 1 card is drawn, **When** the user opens the enlarged full-artwork
   view, **Then** previous/next navigation controls are hidden so the interface remains
   uncluttered.
4. **Given** the application is set to Italian or English, **When** the user inspects
   the enlarge cue and enlarged artwork view, **Then** every label, caption, close
   action, and screen-reader announcement uses the active language.

---

### User Story 3 - Responsive Fit, Visual Craft & Accessibility (Priority: P2)

Whether a book club shares a wide desktop monitor, passes around a tablet, or views the
reading on a compact smartphone in portrait or landscape orientation, the enlarged card
artwork fits completely within the visible screen with balanced breathing room, crisp
high-DPI rendering, cohesive Midnight Celestial & Art Nouveau styling, comfortable touch
targets, smooth transitions (honoring reduced-motion preferences), and full WCAG AA
accessibility.

**Why this priority**: The entire purpose of enlarging the card is to see the full
artwork clearly on any device without clipping, scrolling, or accessibility barriers.

**Independent Test**: Can be fully tested across desktop, tablet, mobile portrait,
compact mobile (320px), and reduced-motion modes by verifying the entire enlarged image
and close control remain inside the viewport bounds with zero overflow, full keyboard
operability, and zero WCAG AA violations.

**Acceptance Scenarios**:

1. **Given** the enlarged artwork view is opened on desktop, tablet, mobile, or compact
   mobile viewports (portrait or landscape), **When** the view finishes opening,
   **Then** the entire card image fits cleanly within the viewport bounds without
   cropping, aspect-ratio distortion, or page scrolling, and interactive controls remain
   comfortably reachable (`>= 44px` touch target size on touch viewports).
2. **Given** a keyboard-only user opens the enlarged artwork view, **When** they tab
   through controls, step between cards, or press Escape, **Then** focus stays cleanly
   managed inside the enlarged view with visible focus rings and never leaks to the
   background table.
3. **Given** the user's system enables reduced-motion preferences, **When** the enlarged
   view opens, switches cards, or closes, **Then** decorative scale/slide transitions
   simplify immediately while keeping state changes clear and responsive.
4. **Given** the enlarged artwork view is displayed, **When** checked for readability
   and assistive-technology compliance, **Then** all visible text and controls satisfy
   WCAG AA contrast ratios and expose clear localized labels and live announcements.

---

### Edge Cases

- **Escape key layering**: Pressing Escape while the enlarged artwork view is open MUST
  dismiss only the enlarged view and leave the underlying card detail view open; a
  second Escape then dismisses the card detail view back to the reading table.
- **Backdrop click layering**: Clicking the dimmed backdrop around the enlarged artwork
  MUST close only the enlarged view and MUST NOT propagate through to close the
  underlying card detail view.
- **Broken or missing card image**: If a card's illustration fails to load, the detail
  view and enlarged view MUST handle the failure gracefully without console errors or
  layout collapse—displaying the card's title, accessible visual description, and an
  always-accessible close control.
- **Rapid repeated clicks**: Rapidly clicking the card artwork trigger or close control
  during an open/close transition MUST never leave the enlarged view stuck open,
  duplicated, or with lost focus.
- **Short or landscape viewports**: On wide-but-short screens (such as a phone rotated
  horizontally or a compact laptop), the enlarged illustration MUST scale down
  proportionally by height so 100% of the artwork and the close control remain visible
  simultaneously without vertical clipping.
- **Dismissing detail view or resetting reading**: Closing the card detail view or
  resetting the reading MUST ensure any enlarged-view state is cleanly reset so future
  detail openings always start in standard detail view.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Inside the card detail view, the card illustration MUST act as an
  interactive trigger (supporting both pointer click and keyboard activation) with a
  clear, unobtrusive visual affordance indicating that activating it enlarges the full
  artwork.
- **FR-002**: Activating the card artwork inside the detail view MUST open a dedicated
  enlarged full-artwork view above the detail view showing 100% of the card image in
  its natural aspect ratio with zero cropping, distortion, or overlaid frames/text
  covering the illustration itself.
- **FR-003**: The enlarged full-artwork view MUST display the artwork at the largest
  comfortable size that fits entirely within the current viewport alongside a clearly
  visible close control and a concise, non-overlapping caption showing the card's
  numeral, title, and (for multi-card spreads) spread position.
- **FR-004**: Users MUST be able to dismiss the enlarged full-artwork view via a
  dedicated close control, clicking outside the enlarged artwork, clicking the artwork
  again, or pressing the Escape key—closing only the enlarged layer and keeping the
  card detail view open underneath.
- **FR-005**: Closing the enlarged full-artwork view MUST return keyboard focus to the
  card artwork trigger inside the card detail view.
- **FR-006**: When more than one card is drawn, the enlarged full-artwork view MUST
  allow users to step to the previous or next drawn card (via navigation controls and
  Left/Right arrow keys) and keep the underlying card detail view synchronized with the
  currently inspected card; when only one card is drawn, previous/next controls MUST be
  omitted.
- **FR-007**: All visual cues, captions, accessible labels, close actions, and
  screen-reader announcements for the enlarged artwork feature MUST be localized in
  both Italian (default) and English, matching the active application language.
- **FR-008**: The enlarged full-artwork view MUST match the Midnight Celestial & Art
  Nouveau visual identity, animate smoothly on open, card switch, and close, and
  automatically simplify transitions when system reduced-motion preferences are active.
- **FR-009**: The enlarged full-artwork view MUST be fully responsive across desktop,
  tablet, mobile, and compact mobile viewports with zero unintended overflow, comfortable
  mobile touch targets (`>= 44px`), visible keyboard focus indicators, proper modal
  focus containment, and WCAG AA contrast compliance.
- **FR-010**: If a card illustration fails to load, the enlarged view MUST present a
  clean, accessible fallback displaying the card's title and localized visual description
  with the close control remaining operable and zero console errors.

### Key Entities *(include if feature involves data)*

- **Enlarged Artwork View State**: Transient presentation state tied to the open card
  detail session indicating whether the full-artwork lightbox is currently active for
  the selected drawn card; always cleared automatically when the card detail view closes
  or the reading resets, and never persisted to browser storage.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can enlarge a card from its detail view and return to the detail
  view in 1 click (or 1 key press) each, with the enlarged view opening visibly within
  150 milliseconds of input.
- **SC-002**: Across desktop, tablet, mobile, and compact mobile viewports (including
  short viewports), 100% of the enlarged card artwork's bounding area fits within the
  visible viewport with zero cropping of the image content and zero horizontal page
  overflow.
- **SC-003**: 100% of dismissal paths (close button, backdrop click, artwork click,
  and Escape key) close only the enlarged view while keeping the underlying card detail
  view open and restoring keyboard focus accurately.
- **SC-004**: 100% of enlarged-view interactions (opening, stepping between cards in
  multi-card spreads, bilingual Italian/English labels, reduced-motion mode, and
  dismissal) pass automated unit/integration, end-to-end, and WCAG AA accessibility
  checks across mobile and desktop viewports with zero violations.

## Assumptions

- **Single-Level Full-Fit Zoom**: A single click toggles to a clean full-viewport
  fit-to-screen presentation showing the complete illustration uncropped; multi-level
  pinch/pan magnification (e.g., 2x–4x tiled pan) is out of scope for this feature.
- **Unobstructed Artwork Presentation**: Inside the enlarged view, the tarot card image
  is displayed cleanly without the decorative gold filigree frame overlay or text plates
  sitting on top of the artwork, so users can inspect every detail of the illustration
  edge to edge.
- **Ephemeral View State**: Whether the enlarged artwork view is open is transient UI
  state and does not need to persist across browser reloads (reloading restores the
  drawn spread on the table as before).
- **Existing Artwork Assets**: The feature enlarges the existing high-resolution tarot
  card illustrations already bundled in the application without requiring separate
  external image hosting or backend services.
