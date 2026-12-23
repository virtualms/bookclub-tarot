# Feature Specification: Consistent Celestial Text Separator Across All Pages

**Feature Branch**: `010-page-header-divider`

**Created**: 2026-12-23

**Status**: Draft

**Input**: User description: "SU ogni pagina deve essere presente il simbolo di separazione del testo come in \"Book Club Tarot\" e \"Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria.\""

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Celestial Text Separator on Every Application Page (Priority: P1)

Whenever a participant navigates to any page of the application—**Tarot Reading** (**Lettura Tarocchi**), **Album**, or **Settings**—the page header consistently displays the same ornamental celestial text separator (the centered golden horizontal hairline with a four-point star and flanking accent dots) positioned cleanly between the main page title and the introductory subtitle, matching the signature masthead seen between **"Book Club Tarot"** and **"Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria."**

**Why this priority**: Currently only the Tarot Reading page displays this visual separator between its title and subtitle, while Album and Settings place the subtitle directly beneath the title without it. Adding the identical separator to every page delivers the core user request and establishes an unmistakable, unified editorial identity across the entire application.

**Independent Test**: Can be fully tested by visiting each top-level page (**Tarot Reading**, **Album**, and **Settings**) in turn and verifying that every page displays the exact same centered celestial separator positioned vertically between its main page title and its introductory subtitle.

**Acceptance Scenarios**:

1. **Given** the user is on the **Tarot Reading** page in standard (non-presentation) view, **When** they view the page header, **Then** the celestial text separator appears centered directly between the main title (**"Book Club Tarot"** / **"Bookclub Tarot"**) and the subtitle (**"Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria."** / **"Draw up to five Major Arcana cards to spark rich literary conversation."**).
2. **Given** the user navigates to the **Album** page, **When** they view the page header, **Then** the same celestial text separator appears centered directly between the main title block (**"Album degli Arcani"** / **"Arcana Album"** with its alchemical emblem) and the introductory subtitle (**"Esplora i 22 Arcani Maggiori con illustrazioni, significati narrativi e spunti di discussione."** / **"Explore all 22 Major Arcana with illustrations, narrative meanings, and discussion prompts."**).
3. **Given** the user navigates to the **Settings** page, **When** they view the page header, **Then** the same celestial text separator appears centered directly between the main title block (**"Settings"** with its alchemical emblem) and the introductory subtitle (**"Personalizza lingua, rituale di pesca, animazioni e sessione corrente."** / **"Customize language, dealing ritual, animations, and your current session."**).

---

### User Story 2 - Unified Visual Consistency Across Languages & Page States (Priority: P2)

Across both supported languages (Italian and English) and across dynamic page states—such as filtering cards in the Album, displaying zero search matches in the Album, switching languages in Settings, or entering and exiting Presentation Mode on the Reading table—the celestial separator remains visually identical in proportions, alignment, color, and spacing whenever a page header is displayed.

**Why this priority**: Ensures the separator feels like an intentional, cohesive part of the design system regardless of language or user activity rather than an inconsistent per-page decoration.

**Independent Test**: Can be fully tested by switching between Italian and English on Settings, verifying the separator persists identically on all three pages in both languages, searching for both matching and non-matching queries in the Album to confirm header stability, and toggling Presentation Mode on and off on the Reading page.

**Acceptance Scenarios**:

1. **Given** the user switches the interface language between Italian and English on the **Settings** page, **When** they inspect **Settings**, **Album**, and **Tarot Reading**, **Then** the celestial text separator remains centered between each page's localized title and subtitle with identical proportions, color, and vertical rhythm.
2. **Given** the user is on the **Album** page and enters a search query that filters the gallery or produces an empty-results state, **When** the results update, **Then** the page header's title, celestial text separator, and subtitle remain steadily displayed without shifting or disappearing.
3. **Given** the user enters **Presentation Mode** on the **Tarot Reading** page, **When** the clean-table presentation view is active, **Then** the page header (including its title, separator, and subtitle) remains cleanly hidden; **When** the user exits **Presentation Mode**, **Then** the full page header with the celestial text separator reappears intact.

---

### User Story 3 - Responsive Scaling & Non-Intrusive Accessibility (Priority: P3)

On desktop, tablet, and compact mobile screens (`320px` to `1440px+`), the celestial separator scales gracefully without causing horizontal overflow or crowding the title and subtitle, renders crisply on high-DPI displays, and remains purely decorative so keyboard users and screen-reader users experience zero extra tab stops or redundant spoken announcements.

**Why this priority**: Upholds the application's responsive ergonomics, visual craft, and accessibility standards on every device and assistive technology.

**Independent Test**: Can be fully tested across desktop, tablet, and compact mobile viewports (`320px–1440px+`) by checking visual centering, crispness, and zero horizontal overflow, and by navigating each page via keyboard and assistive-technology inspection to confirm the separator is never focused or announced.

**Acceptance Scenarios**:

1. **Given** a user views **Tarot Reading**, **Album**, or **Settings** on desktop, tablet, or compact mobile (`320px` width), **When** the page renders, **Then** the celestial text separator scales proportionally to fit comfortably within the viewport with centered alignment, crisp lines, and zero horizontal overflow.
2. **Given** a keyboard or screen-reader user navigates through the header of **Tarot Reading**, **Album**, or **Settings**, **When** moving sequentially from the navigation controls into the page title and subtitle, **Then** the celestial text separator receives no keyboard focus and produces no screen-reader announcement.

---

### Edge Cases

- **Presentation Mode (clean table)**: On the Tarot Reading page, Presentation Mode intentionally hides the entire masthead (title, separator, and subtitle) to maximize table space for cards; the separator must not float on screen alone when the masthead is hidden, and must reappear together with the title and subtitle when exiting Presentation Mode.
- **Ultra-narrow viewports (`320px`)**: When a page title or subtitle wraps onto multiple lines on narrow mobile screens, the separator must remain horizontally centered on its own line between the full title block and the subtitle without overlapping text or causing horizontal scrolling.
- **Alchemical emblem alongside Album and Settings titles**: Because Album and Settings display a circular alchemical emblem next to the title text, the separator must sit cleanly below the entire title-and-emblem row (rather than colliding with the emblem or offsetting off-center) and above the subtitle.
- **Switching rapidly between pages**: Moving back and forth across Tarot Reading, Album, and Settings must consistently display the separator on every active page without duplication (never showing two separators on the same page header) or flicker.
- **Reduced-motion preferences**: Both system-level and in-app reduced-motion preferences must leave the separator static, crisp, and visually consistent across all pages.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Every top-level application page that presents a page header with a title and subtitle—specifically **Tarot Reading**, **Album**, and **Settings**—MUST display the decorative celestial text separator directly between the main title block and the introductory subtitle.
- **FR-002**: The celestial text separator displayed on **Album** and **Settings** MUST be visually identical in artwork, proportions, color palette, horizontal centering, and vertical spacing rhythm to the separator already shown between **"Book Club Tarot"** and **"Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria."** on the **Tarot Reading** page.
- **FR-003**: On **Album** and **Settings**, where an alchemical emblem accompanies the page title, the separator MUST be positioned centered beneath the complete title-and-emblem row and directly above the page subtitle.
- **FR-004**: Each page header MUST render exactly one celestial text separator between its title and subtitle (never missing and never duplicated), preserving this consistency in both Italian and English and across all interactive states of each page (such as active or empty search filtering in the Album).
- **FR-005**: When **Presentation Mode** is active on the **Tarot Reading** page and the page masthead is hidden, the separator MUST also remain hidden; exiting **Presentation Mode** MUST restore the masthead with the separator intact.
- **FR-006**: The celestial text separator on every page MUST be treated strictly as decorative—excluded from keyboard focus order and ignored by screen readers—while maintaining crisp visual rendering and zero accessibility regressions.
- **FR-007**: The celestial text separator MUST scale responsively across desktop, tablet, and mobile viewports (`320px` to `1440px+`) without clipping, overlapping wrapped text, or introducing horizontal overflow.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of top-level application pages with a page header (**Tarot Reading**, **Album**, and **Settings**) display exactly one centered celestial text separator between the page title block and introductory subtitle in both Italian and English.
- **SC-002**: Visual inspection across all three pages confirms uniform separator dimensions, color, centering, and spacing matching the existing Tarot Reading reference masthead, with 0 visual discrepancies and 0 horizontal overflow across viewports from `320px` to `1440px+`.
- **SC-003**: Automated accessibility and keyboard navigation checks across all three pages report 0 WCAG AA violations, 0 focusable separator elements, and 0 screen-reader announcements generated by the decorative separator.
- **SC-004**: Switching between all three pages, toggling between Italian and English, filtering the Album (including empty-result state), and entering/exiting Presentation Mode preserve the expected separator visibility in 100% of transitions.

## Assumptions

- "Every page" ("ogni pagina") refers to every top-level application page/mode that presents a page header masthead with a title and subtitle: **Tarot Reading** (`Lettura Tarocchi`), **Album** (`Album degli Arcani`), and **Settings**.
- Transient modal overlays and lightboxes (such as individual card detail dialogs, enlarged artwork lightboxes, and manual copy fallback dialogs) are not top-level pages and do not use the page title-and-subtitle masthead pattern; they are out of scope for this change.
- **Presentation Mode** intentionally hides the Reading page masthead (title, separator, and subtitle) to keep focus on the spread cards; keeping the masthead hidden in Presentation Mode preserves existing behavior.
- The existing celestial separator design on the **Tarot Reading** page serves as the single visual reference standard for all pages, and any future top-level page added to the application should follow the same header separator pattern.
