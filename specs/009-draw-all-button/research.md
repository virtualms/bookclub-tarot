# Phase 0 Research: Single "Draw All" Button Replacing Quick-Spread Presets

**Feature**: `009-draw-all-button` | **Date**: 2026-12-22

## Design Decisions

### Decision 1: Replace `dealQuickSpread` with `drawAllRemainingCards` Composed Over `drawNextCard`

- **Decision**: Replace `dealQuickSpread(state, count, rng)` in `src/domain/reading.ts` with `drawAllRemainingCards(state, rng)` that loops `MAX_SPREAD_CARDS - state.drawn.length` times invoking `drawNextCard`.
- **Rationale**: Composing over `drawNextCard` automatically inherits every invariant: exact 5-card cap, uniqueness, `discardedPool` recycling when `remainingPool` runs low after multiple redraws, `dealFaceDown` applied strictly to newly drawn cards, and zero mutation of already-drawn slots (preserving positions, modifiers, and revealed states).
- **Alternatives considered**:
  - Keeping `dealQuickSpread` unused alongside `drawAllRemainingCards`: Rejected — violates Constitution Principle I (no dead code).

### Decision 2: Stagger Only Newly Drawn Cards in `useReadingSession`

- **Decision**: On `DRAW_ALL`, record `previousCount = reading.drawn.length`, then populate `dealBatch` strictly for `nextReading.drawn.slice(previousCount)` indexed `0 .. addedCount - 1`.
- **Rationale**: Ensures cards already on the table (`0 .. previousCount - 1`) remain completely motionless without re-flipping or flickering when the user draws 1–4 cards manually and then clicks `"Pesca Tutte"` / `"Draw All"` (FR-004).
- **Alternatives considered**:
  - Assigning `dealBatch` to all 5 slots: Rejected — causes jarring re-deal animation on cards the user already inspected or modified.

### Decision 3: Primary Button Visual Hierarchy & Stable Disabled State at 5/5

- **Decision**: Style `"Pesca Tutte"` / `"Draw All"` as the single `.btn.btn--primary` burnished-gold pill inside `.action-bar` (`data-action="draw-all"`), remaining anchored in place and transitioning to `disabled` when `drawnCount >= MAX_SPREAD_CARDS`.
- **Rationale**: Gives the command bar one unmistakable primary action, eliminates the 6-button quick-deal row, prevents toolbar jump when reaching 5/5, and matches the disabled-state pattern of adjacent controls (`Spunto casuale`, `Modalità Presentazione`).
- **Alternatives considered**:
  - Hiding `"Pesca Tutte"` at 5/5: Rejected — shifts remaining toolbar buttons abruptly when the 5th card is drawn.
