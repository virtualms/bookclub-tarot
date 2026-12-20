<!--
Sync Impact Report
- Version change: uninitialized template -> 1.0.0
- Modified principles:
  - [PRINCIPLE_1_NAME] -> I. Code Quality & Clean Architecture
  - [PRINCIPLE_2_NAME] -> II. Comprehensive Testing Discipline (NON-NEGOTIABLE)
  - [PRINCIPLE_3_NAME] -> III. Maintainability & Sustainable Simplicity
  - [PRINCIPLE_4_NAME] -> IV. Exceptional User Experience & Accessibility
  - [PRINCIPLE_5_NAME] -> V. Visual Craft & Graphic Excellence
- Added sections:
  - Design & Technical Standards
  - Development Workflow & Quality Gates
  - Governance (populated rules and versioning policy)
- Removed sections: None
- Follow-up TODOs: None (all placeholders populated; remove this HTML comment before committing)
-->

# Bookclub Tarot Constitution

## Core Principles

### I. Code Quality & Clean Architecture

All production code MUST pass automated formatting, linting, and static type or
analysis checks with zero warnings before merge. Modules and components MUST follow
single responsibility with explicit interfaces and clear separation between domain
logic, state management, and UI presentation. Dead code, commented-out blocks,
unexplained magic values, and silently swallowed errors are prohibited; every
failure path MUST be handled explicitly with actionable diagnostics.

*Rationale*: High baseline code quality prevents defect accumulation and keeps every
subsequent feature fast and safe to deliver.

### II. Comprehensive Testing Discipline (NON-NEGOTIABLE)

Every new feature and bug fix MUST ship with automated tests covering core behavior,
edge cases, and regression scenarios; failing, flaky, or unexplained skipped tests
MUST NOT be merged. Domain logic and state transitions MUST be covered by fast,
deterministic unit tests, while critical user flows and component contracts MUST be
verified by integration or end-to-end tests. Every bug fix MUST begin with a
reproducing test that fails before the fix and passes afterward. Tests MUST be
isolated, repeatable, and free of live external network dependencies outside
dedicated integration suites.

*Rationale*: Reliable automated tests give contributors confidence to evolve both
architecture and visual polish without introducing regressions.

### III. Maintainability & Sustainable Simplicity

Contributors MUST favor simple, readable, idiomatic solutions over premature
abstraction (YAGNI); every new dependency or architectural layer MUST justify its
ongoing maintenance cost. Shared logic, utilities, and UI primitives MUST be
consolidated into cohesive, well-named modules rather than copy-pasted across
features. Public interfaces, non-obvious invariants, and significant architectural
decisions MUST be documented near the code so any contributor can understand and
modify them safely. Structural refactoring MUST proceed in small increments backed
by passing tests.

*Rationale*: A maintainable, low-friction codebase preserves development velocity
and keeps the project welcoming to work in over time.

### IV. Exceptional User Experience & Accessibility

Every user flow MUST be intuitive, responsive, and resilient across mobile, tablet,
and desktop viewports, presenting clear states for loading, empty data, errors, and
confirmation. Interactions MUST feel immediate and clear: layout shifts MUST be
minimized, copy MUST be concise and helpful, and transitions MUST guide orientation
rather than block user input. Accessibility is mandatory: all UI surfaces MUST use
semantic markup, support full keyboard navigation with visible focus indicators,
provide meaningful screen-reader labels, meet WCAG AA color contrast ratios, and
respect `prefers-reduced-motion`.

*Rationale*: Great UX turns a functional tool into an effortless, inclusive
experience for every member regardless of device or ability.

### V. Visual Craft & Graphic Excellence

The application MUST uphold a cohesive, intentional design system with unified
typography, color tokens, spacing scales, elevation, and iconography—generic or
unstyled defaults MUST NOT ship in user-facing surfaces. Custom graphics, tarot
imagery, illustrations, and icons MUST render crisply on high-DPI displays, preserve
aspect ratios without distortion, and be optimized for fast delivery. Visual
hierarchy, atmospheric polish, and smooth motion (targeting 60fps via GPU-composited
properties where possible) MUST be treated as first-class acceptance criteria
alongside functional correctness, never sacrificing text legibility.

*Rationale*: Distinctive graphic craft and visual delight are central to the
identity and emotional resonance of a tarot-themed bookclub experience.

## Design & Technical Standards

- **Design System Discipline**: Colors, typography, spacing, radii, shadows, and
  motion timings MUST come from centralized design tokens and reusable UI primitives
  rather than ad-hoc inline values.
- **Asset & Graphic Hygiene**: Icons and geometric UI artwork MUST prefer crisp
  vector formats (SVG); raster illustrations and card art MUST use optimized modern
  formats, explicit dimensions to prevent layout shift, and responsive sizing or
  lazy loading where appropriate.
- **Static Quality Baseline**: The repository MUST maintain a single-command local
  and CI verification suite covering formatting, linting, static type/analysis
  checks, and automated tests once the tech stack is initialized.
- **Responsive & Accessible Baselines**: Every interactive view MUST be verified at
  mobile and desktop breakpoints, operate cleanly via keyboard alone, and satisfy
  WCAG AA contrast thresholds in all supported themes.

## Development Workflow & Quality Gates

- **Automated Verification Gate**: Formatting, linting, static checks, and the full
  automated test suite MUST pass cleanly before any change is merged.
- **Visual & UX Review Gate**: Changes affecting layout, styling, animations, or
  graphics MUST be visually inspected across desktop and mobile viewports, verifying
  loading, empty, and error states as well as contrast, keyboard focus, and reduced
  motion behavior.
- **Constitution Compliance Check**: Feature specifications, implementation plans,
  and pull requests MUST explicitly verify alignment with all five Core Principles;
  any deliberate exception MUST document its rationale and remediation plan.
- **Focused Increments**: Changes SHOULD be scoped to a single logical unit of work
  so code and visual reviews remain thorough and regressions stay easy to isolate.

## Governance

This constitution supersedes ad-hoc coding conventions, styling habits, and informal
workflow shortcuts across the Bookclub Tarot project.

- **Amendment Procedure**: Any proposed change to this constitution MUST state the
  motivation, specify added/modified/removed rules, receive explicit project
  approval before adoption, and include a migration note whenever existing code,
  tests, or design assets require updates.
- **Versioning Policy**: Constitution versions follow semantic versioning
  (`MAJOR.MINOR.PATCH`): MAJOR for backward-incompatible governance changes or
  principle removals/redefinitions; MINOR for new principles or materially expanded
  guidance; PATCH for clarifications, wording refinements, or typo fixes.
- **Compliance Review**: Every specification, technical plan, and pull request MUST
  pass a constitution compliance check. Unresolved principle violations block merge
  unless a time-bound waiver is explicitly documented and approved.

**Version**: 1.0.0 | **Ratified**: 2026-12-20 | **Last Amended**: 2026-12-20
