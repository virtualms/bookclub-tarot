# Feature Specification: Interactive Component Migration & Automated Master Build

**Feature Branch**: `feat/react-porting`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "I want to move the current project from html + css to React for better customization, capabilities and animation. I want to convert the code to React + Typescript and create a Github action to autobuild the app on master push"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Seamless Feature Parity in the Upgraded Reading Experience (Priority: P1)

A book club host or member opens the migrated Bookclub Tarot application to run a book
discussion session. Every existing capability works identically to the current
application—drawing 1 to 5 unique upright Major Arcana cards, using quick-deal presets
from an empty table, optionally attaching/randomizing/clearing localized narrative
modifiers on any drawn card, opening a card's detailed literary description and
discussion hints, stepping between drawn cards, switching between Italian (default) and
English without losing the spread, preserving the active reading across browser reloads,
and copying the formatted discussion guide (including its accessible manual fallback).
The Midnight Celestial & Art Nouveau visual craft remains intact with zero regressions.

**Why this priority**: Preserving 100% of the existing book club reading experience is
the foundational requirement of any migration; users must never lose working features,
localized content, or visual quality during a platform upgrade.

**Independent Test**: Can be fully tested by executing the complete end-to-end reading
journey—empty table, quick-deal and incremental draws up to the 5-card limit, narrative
modifier changes, card detail inspection and next/previous navigation, language
switching, reload persistence, discussion-guide copy and fallback, and reading reset—and
verifying identical behavior across desktop, tablet, and mobile viewports.

**Acceptance Scenarios**:

1. **Given** a user opens the application for the first time, **When** the reading table
   loads, **Then** the interface defaults to Italian, displays an empty 5-slot spread
   (`0` of `5`), presents the Midnight Celestial & Art Nouveau visual identity, and
   offers both single-card draw and 1–5 card quick-deal presets.
2. **Given** a user draws cards incrementally or via quick-deal up to 5 cards, **When**
   each card enters the spread, **Then** all drawn cards are unique from the 22 Major
   Arcana deck, the drawn counter updates accurately, drawing is disabled at 5 cards
   with a clear status message, and previously drawn cards remain stable without
   re-rendering glitches.
3. **Given** at least one card is on the table, **When** the user attaches, changes,
   randomizes, or clears a narrative modifier, opens the card detail view, steps between
   drawn cards via controls or arrow keys, switches language between Italian and English,
   or reloads the browser, **Then** every action preserves the active spread, reflects
   immediately across both the table and any open overlay, and survives page reload.
4. **Given** at least one card is on the table, **When** the user activates "Copy
   Discussion Guide", **Then** the localized formatted guide is copied with clear
   confirmation feedback—or, if clipboard access is unavailable, an accessible fallback
   overlay presents the selectable guide text.
5. **Given** a reading is in progress or complete, **When** the user activates "New
   Reading", **Then** the spread clears to `0` of `5`, any open overlay closes cleanly,
   and all 22 cards are restored to a freshly shuffled deck.

---

### User Story 2 - Automated Build and Verification on Master Push (Priority: P1)

A project maintainer merges or pushes changes to the `master` branch. Without any manual
build or release steps, an automated pipeline triggers immediately, installs project
dependencies, runs all static quality checks and automated tests, builds the production
static bundle for the migrated application, and publishes the built output when all
checks succeed. If any quality check, test, or build step fails, the pipeline stops
before publishing and surfaces clear failure diagnostics.

**Why this priority**: Automated builds on `master` push guarantee that the migrated
application always compiles cleanly, passes its quality gates, and stays continuously
deliverable without manual intervention.

**Independent Test**: Can be fully tested by pushing a commit to `master` (and opening a
pull request targeting `master`), verifying that the workflow triggers automatically,
executes linting, type checking, automated tests, and the production build, produces a
valid runnable static bundle, and blocks publishing whenever a deliberate check failure
is introduced.

**Acceptance Scenarios**:

1. **Given** a maintainer pushes a valid commit to `master`, **When** the push event is
   received by the repository host, **Then** the automated workflow starts without
   manual intervention, runs all quality gates and automated tests, builds the
   production bundle cleanly, and publishes the updated static site artifact.
2. **Given** a commit contains a type error, formatting/lint violation, failing test, or
   build error, **When** pushed to `master` or submitted in a pull request targeting
   `master`, **Then** the automated workflow fails at the offending step, reports
   actionable diagnostics, and does not publish a broken build.
3. **Given** the automated build completes successfully, **When** the generated static
   output is served from a subpath or static host, **Then** all scripts, styles, card
   illustrations, and icons resolve cleanly with zero missing assets or runtime errors.

---

### User Story 3 - Fluid, Interruptible Animations and Tactile Motion Polish (Priority: P2)

A book club participant draws cards, hovers or focuses across the spread, attaches
narrative modifiers, and opens or steps through card detail views. Because the
interface updates incrementally rather than rebuilding the whole page on every action,
animations feel responsive, fluid, and tactile: newly dealt cards glide and flip into
place with smooth staggering while existing cards stay undisturbed, interactive focus
and hover transitions never jitter on state updates, and detail overlays transition in,
step between cards, and dismiss gracefully—while automatically simplifying when the
user prefers reduced motion.

**Why this priority**: Better animation quality and richer interactive responsiveness
are primary motivations for migrating away from static full-DOM HTML string replacement.

**Independent Test**: Can be fully tested by drawing single cards, triggering a 5-card
quick-deal, toggling modifiers and language while cards are visible, rapidly clicking
draw, opening and stepping through the card detail overlay, and verifying both standard
motion (smooth, non-flickering transitions) and reduced-motion mode (instant,
comfortable updates).

**Acceptance Scenarios**:

1. **Given** a spread already contains 1 to 4 cards, **When** the user draws the next
   card, **Then** only the newly drawn card plays its entrance and flip reveal animation
   while previously drawn cards remain steady without flickering or re-animating.
2. **Given** an empty table, **When** the user triggers a multi-card quick-deal (for
   example, 3 or 5 cards), **Then** cards enter and flip in a smooth staggered sequence
   that remains interruptible—clicking any card immediately opens its complete detail
   view without waiting for other cards' animations to finish.
3. **Given** cards are displayed on the table, **When** the user changes a card's
   narrative modifier, switches language, or copies the discussion guide, **Then** the
   active control retains focus cleanly, existing card artwork does not flicker or
   reload, and visual status feedback animates smoothly in and out.
4. **Given** a user opens, navigates between cards inside, or closes the card detail
   overlay, **Then** overlay entrance, card-to-card content transitions, and dismissal
   animate smoothly and restore keyboard focus to the triggering card upon close.
5. **Given** the user's device or operating system enables reduced-motion preferences,
   **When** any draw, flip, hover, modifier, or overlay transition occurs, **Then**
   decorative motion is suppressed or reduced to minimal opacity feedback without
   delaying interaction or obscuring state changes.

---

### User Story 4 - Modular, Customizable Foundation for Future Capabilities (Priority: P2)

A maintainer or designer wants to evolve Bookclub Tarot over time—such as customizing
visual themes, adjusting card presentation and motion choreography, extending narrative
modifiers, or adding new interactive discussion tools. The migrated application
separates domain rules, localized deck data, persistence, visual design tokens, and
self-contained interactive UI building blocks with strict static type contracts, making
isolated customization straightforward and safe to verify.

**Why this priority**: Unlocking easier customization and future interactive
capabilities is a core goal of the migration; establishing clean boundaries now prevents
coupling and keeps future enhancements fast and low-risk.

**Independent Test**: Can be verified by inspecting architectural separation and running
isolated component and domain tests, confirming that visual styling tokens, card
presentation, spread controls, detail overlays, and domain state transitions can each
be tested and adjusted independently without modifying unrelated modules.

**Acceptance Scenarios**:

1. **Given** a maintainer updates centralized design tokens (colors, typography, spacing,
   or motion timings), **When** the application is rendered, **Then** the table, deck,
   cards, controls, and overlays consistently reflect the updated visual tokens without
   requiring scattered per-element edits.
2. **Given** a maintainer modifies or extends one UI surface (such as the card
   presentation, narrative modifier controls, or detail overlay), **When** automated
   checks run, **Then** static type checking catches contract mismatches before runtime
   and isolated tests verify that surface independently from the rest of the table.
3. **Given** domain rules (deck shuffling, drawing without replacement, 5-card limit,
   modifier assignment, discussion-guide formatting, and session persistence) are
   exercised, **When** executed in tests, **Then** they remain cleanly decoupled from
   UI rendering and pass without requiring a full browser environment.

---

### Edge Cases

- **Rapid repeated draw interactions**: Rapidly activating the draw button or clicking
  the deck while a card reveal animation is in progress MUST never draw duplicate cards,
  exceed 5 cards, or leave cards stuck face-down or half-animated.
- **Inspecting a card mid-animation**: Activating a card while its deal or flip
  animation is still running MUST immediately open its complete detail view with no
  blank artwork, missing text, or broken focus restoration on close.
- **Changing language or modifiers while an overlay is open**: Switching locale or
  modifying a card's narrative lens while the card detail view or copy-fallback overlay
  is open MUST keep the overlay open, update its content seamlessly, and preserve
  keyboard focus within the overlay.
- **Broken or slow card artwork loading**: If any card illustration fails to load or
  loads slowly, the card MUST maintain its exact aspect ratio with zero layout shift
  and continue to show legible numeral, title, and interactive cues without console
  errors.
- **Unavailable or corrupted saved session data**: If locally persisted session data is
  missing, unreadable, or structurally invalid on startup, the application MUST recover
  silently to an empty reading table (`0` of `5`) in the default Italian locale without
  crashing.
- **Keyboard-only navigation & focus trapping**: Opening either overlay (card detail or
  copy fallback) MUST trap focus cleanly inside the overlay, support Escape dismissal,
  support Left/Right arrow navigation between drawn cards in the detail overlay, and
  return focus to the triggering element on close.
- **Subpath deployment asset resolution**: When the automated build output is deployed
  under a repository subpath (such as `/<repo-name>/`), all static assets (card art,
  card back, favicon, bundled assets) MUST load reliably using relative paths.
- **Concurrent pushes to `master`**: When multiple commits are pushed to `master` in
  quick succession, the automated build and deployment workflow MUST handle concurrency
  cleanly so the latest commit's verified build is what finishes deployed without race
  conditions or partial artifact corruption.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST migrate its entire user interface from the current
  static HTML-and-CSS markup approach to a modular, component-based React + TypeScript
  application with strict static type checking across all domain, data, storage, and
  UI modules.
- **FR-002**: The migrated application MUST maintain 100% functional parity with the
  existing Bookclub Tarot experience, including the complete 22-card upright Major
  Arcana deck, incremental draw and 1–5 card quick-deal presets, strict 5-card limit
  without duplicates, optional localized narrative modifiers (select, randomize, clear),
  card detail inspection with next/previous navigation, Italian (default) and English
  language switching, local reload persistence, and one-click discussion guide copying
  with an accessible manual fallback.
- **FR-003**: The migrated application MUST preserve the Midnight Celestial & Art
  Nouveau visual design system—including centralized color, typography, spacing, border,
  elevation, and motion tokens—across desktop, tablet, and mobile viewports with zero
  clipped text, distorted card aspect ratios, or unintended horizontal scrolling.
- **FR-004**: Interactive state updates (drawing a card, changing a modifier, switching
  language, copying the discussion guide, or stepping through card details) MUST update
  only the affected interface elements without full-table redraw flicker, image reload
  flashes, or unintended loss of keyboard focus.
- **FR-005**: The application MUST provide smooth, interruptible animations for card
  dealing (including staggered multi-card quick-deals), 3D card reveal flips, card
  hover/focus elevation, modifier selection feedback, status notifications, and detail
  overlay entrance, card switching, and dismissal—delivering fluid 60fps visual motion
  without jank or layout shift.
- **FR-006**: When the user's system enables reduced-motion preferences, all decorative
  entrance, flip, elevation, and overlay animations MUST automatically simplify or
  suppress while keeping every state change immediate and visually clear.
- **FR-007**: All interactive flows MUST remain fully accessible: semantic landmarks and
  controls, full keyboard operability, visible focus indicators, screen-reader live
  announcements for draws/limits/modifiers/resets/copy feedback, focus management on
  overlay open and close, and WCAG AA color contrast compliance across all views.
- **FR-008**: The codebase MUST preserve clear separation of concerns between
  UI-independent domain logic (deck, reading state transitions, shuffling, discussion
  guide formatting, local session storage) and modular, reusable UI components so
  future visual themes, animations, and book-club capabilities can be customized or
  added in isolation.
- **FR-009**: The repository MUST provide an automated GitHub Actions build workflow
  triggered automatically on every push to `master` (and verifying pull requests
  targeting `master`) that installs dependencies cleanly, runs all static quality gates
  (formatting, linting, type checking) and automated test suites, builds the static
  production bundle, and deploys the verified output on `master` pushes.
- **FR-010**: The production build MUST emit a self-contained static bundle whose asset
  references work reliably from both root and repository-subpath static hosting without
  requiring a backend server.
- **FR-011**: The existing single-command local verification workflow MUST be updated to
  validate the migrated codebase (formatting, linting, style checks, strict static type
  checking, unit/component/integration tests, and production build) with zero warnings
  or errors, alongside automated end-to-end and accessibility tests.

### Key Entities *(include if feature involves data)*

- **Tarot Card**: Immutable archetype record from the 22-card Major Arcana deck with
  identifier, numeral, artwork reference, jewel-toned accent theme, and localized
  Italian/English title, visual description, thematic keywords, literary interpretation,
  and book discussion hints.
- **Reading Session State**: Active table state holding the current locale (`it` or
  `en`), ordered drawn slots (0 to 5 unique cards, each with an optional narrative
  modifier), remaining shuffled deck pool, currently inspected card index (optional),
  and copy-feedback status—persisted locally across reloads.
- **Automated Build Pipeline**: Continuous integration and delivery workflow triggered
  on pushes to `master` (and pull requests targeting `master`), consisting of dependency
  installation, static quality verification, automated testing, production static
  bundling, and static-site publishing on `master`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of existing Bookclub Tarot user journeys (empty table, incremental
  draw, quick-deal 1–5, 5-card limit enforcement, narrative modifier
  select/randomize/clear, card detail inspection and navigation, Italian/English
  switching, reload persistence, discussion guide copy and fallback, and reading reset)
  pass automated end-to-end verification with zero functional regressions.
- **SC-002**: 100% of static quality checks (formatting, code linting, style linting,
  and strict static type checking) and 100% of automated unit, component, integration,
  end-to-end, and WCAG AA accessibility tests pass with zero warnings and zero
  unexplained skips across desktop, tablet, and mobile viewports.
- **SC-003**: Drawing an additional card, toggling a narrative modifier, or switching
  language causes zero visual re-animation or reload flicker on already-drawn cards and
  preserves active keyboard focus without unexpected jumps.
- **SC-004**: Card reveal, quick-deal stagger, hover elevation, and overlay transitions
  respond visibly within 150 milliseconds of user input, run smoothly without layout
  shifts (cumulative layout shift near zero), and simplify immediately when
  reduced-motion preferences are active.
- **SC-005**: Every push to the `master` branch automatically triggers the build and
  verification workflow and completes a verified production build within 5 minutes
  without manual steps, blocking publication whenever any check or test fails.
- **SC-006**: Visual design tokens (palette, typography, radii, shadows, and motion
  timings) and modular UI surfaces are isolated so adjusting theme tokens or updating a
  single UI surface requires changes only in its dedicated module without touching
  unrelated domain logic or views.

## Assumptions

- **Target Stack & CI Platform**: Per the user's explicit request, the migration target
  is React with TypeScript for the web application and GitHub Actions for the automated
  build triggered on pushes to `master`. All downstream library choices (animation
  approach, styling strategy, component hierarchy, and workflow step details) are
  deferred to the planning phase.
- **Feature Scope Boundary**: This migration focuses on 100% feature parity, upgraded
  component-driven animations, modular customization readiness, and automated `master`
  builds. Introducing net-new user-facing customization UIs (such as a user-facing theme
  picker, custom card creator, or multi-user sync) is out of scope for this feature and
  will build cleanly on top of this foundation in future features.
- **Existing Static Hosting & Branching**: The repository already deploys a static
  bundle to GitHub Pages and uses `master` as its default branch. The automated
  workflow on `master` push will both verify/autobuild the migrated application and
  continue publishing the built static output to GitHub Pages (while running
  verification-only on pull requests targeting `master`).
- **Existing Domain & Content Assets**: The existing curated 22-card bilingual deck
  data, localized copy, artwork images, and core domain rules remain the authoritative
  source of truth and will be preserved rather than rewritten from scratch.
- **Zero-Backend Static Operation**: The application remains a 100% client-side static
  web app with no backend services, authentication, or external runtime API
  dependencies.
