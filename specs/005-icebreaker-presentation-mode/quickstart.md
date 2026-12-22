# Quickstart Validation Guide: Icebreaker Prompt Picker & Presentation Mode

**Feature**: `005-icebreaker-presentation-mode` | **Date**: 2026-12-22

## Prerequisites

- Node.js 20+ and npm installed
- Dependencies installed (`npm ci` / `npm install`)

## Automated Verification Commands

Run the full quality gate and multi-viewport E2E suite from the repository root:

```bash
npm run verify && npm run test:e2e
```

Targeted suites during development:

```bash
npx vitest run tests/unit/icebreaker.test.ts
npx vitest run tests/integration/icebreaker-presentation.test.tsx tests/integration/accessibility.test.tsx
npm run test:e2e
```

## End-to-End Validation Scenarios

Refer to [contracts/icebreaker-presentation-contract.md](./contracts/icebreaker-presentation-contract.md) and [data-model.md](./data-model.md) for exact selectors and invariants.

1. **Empty & Face-Down Guardrails (US1/AC5, US2/AC5, FR-002, FR-009)**:
   - Open the app with an empty spread.
   - Verify `[data-action="pick-table-icebreaker"]` and `[data-action="toggle-presentation"]` are both disabled.
   - Enable face-down dealing, deal 2 cards: verify `[data-action="toggle-presentation"]` becomes enabled while `[data-action="pick-table-icebreaker"]` stays disabled until at least 1 card is revealed.
2. **Table Icebreaker & Non-Repeating Cycle (US1, FR-001..FR-004, FR-006)**:
   - Reveal 2 cards (6 total prompts) and click `[data-action="pick-table-icebreaker"]`.
   - Confirm `[data-testid="icebreaker-spotlight"]` displays a prompt from a revealed card and highlights the source card (`[data-icebreaker-source="true"]`).
   - Click `[data-action="icebreaker-another"]` 5 times: confirm all 6 prompts are unique; click a 7th time: confirm it does not immediately repeat the 6th prompt.
   - Click `[data-action="icebreaker-open-card"]`: confirm `CardDetailDialog` opens on the source card with that exact prompt highlighted (`[data-icebreaker-highlighted="true"]`).
3. **In-Card Icebreaker (US3, FR-005, FR-006, FR-008)**:
   - Inside `CardDetailDialog`, click `[data-action="pick-card-icebreaker"]` 3 times: confirm all 3 prompts on that card are highlighted once without repeats.
   - Click Next card (`[data-action="next-card"]`): confirm the highlight resets on the newly displayed card.
4. **Presentation Mode & Layered Escape (US2, US4, FR-009..FR-013)**:
   - Assign a narrative lens to slot 1, then click `[data-action="toggle-presentation"]`.
   - Confirm header, deck altar, footer, empty slots, and editing bars are hidden; `[data-testid="presentation-bar"]` is visible; drawn cards expand cleanly with zero horizontal overflow; slot 1 shows `[data-testid="presentation-lens-badge"]`.
   - Trigger `[data-action="presentation-icebreaker"]` inside Presentation Mode and verify spotlight appears cleanly.
   - Open a revealed card, then open artwork zoom; press `Escape` three times: (1) closes lightbox only, (2) closes detail dialog only, (3) exits Presentation Mode and returns focus to `[data-action="toggle-presentation"]`.
5. **Bilingual Live Translation & Transience (US4/AC3, FR-007, FR-014)**:
   - With an active table icebreaker spotlight, switch language IT ↔ EN: confirm the exact same card and prompt index update immediately to the new language.
   - Reload the page: confirm standard interactive mode loads with no stale spotlight or presentation state.
