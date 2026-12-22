---
name: "speckit-loop"
description: "Meta-skill that autonomously orchestrates the full spec-kit delivery pipeline in sequence (speckit-plan -> speckit-checklist -> speckit-tasks -> speckit-analyze -> speckit-implement -> speckit-converge) and loops implement/converge until all requirements, tasks, and verification gates converge with zero remaining gaps."
compatibility: "Requires spec-kit project structure with .specify/ directory and sibling speckit-* skills under .agents/skills/"
metadata:
  author: "bookclub-tarot"
  type: "meta-skill"
  version: "1.0.0"
---

# Spec-Kit End-to-End Delivery Loop (`speckit-loop`)

Orchestrate the complete Spec-Kit workflow for the active feature from planning through verified convergence, executing each stage in strict order and looping until every requirement, task, and quality gate is satisfied.

## User Input

```text
$ARGUMENTS
```

Consider any user-provided options or constraints in `$ARGUMENTS` before starting (for example: custom checklist focus domain, `max_converge_iterations`, `max_analyze_passes`, or explicit instructions to regenerate an existing artifact).

## Prerequisites & Guardrails

1. **Active Feature Spec Required**: Verify that an active feature directory with `spec.md` exists by running:
   ```bash
   python3 .specify/scripts/python/check_prerequisites.py --json --require-spec --paths-only
   ```
   If `spec.md` is missing, STOP immediately and instruct the user to run `/speckit-specify` first.
2. **Load Child Skills Before Each Stage**: Before running any stage, read its sibling skill definition under `.agents/skills/<stage-name>/SKILL.md` and follow its execution rules, templates, and `.specify/extensions.yml` hook checks.
3. **Preserve Child Skill Invariants**:
   - **`speckit-checklist`**: Never mark reviewer-owned custom checklist items `[x]` automatically; leave newly generated items unchecked (`[ ]`). Use autonomous defaults (`Depth: Standard`, `Audience: Reviewer (PR)`, `Focus: Top 2 relevance clusters`) unless `$ARGUMENTS` specifies otherwise.
   - **`speckit-analyze`**: Keep every analysis pass strictly read-only. Apply any remediation edits only *between* passes, then re-run `speckit-analyze`.
   - **`speckit-converge`**: Keep every convergence pass strictly append-only to `tasks.md`. Never edit application code or rewrite existing tasks during convergence; only append `## Phase N: Convergence` when gaps exist, and leave `tasks.md` untouched when converged.
4. **Bounded Safety Caps**:
   - `max_analyze_passes = 3` (default; overridable in `$ARGUMENTS`)
   - `max_converge_iterations = 5` (default; overridable in `$ARGUMENTS`)
   - If a cap is reached with unresolved blockers, STOP cleanly and report the exact remaining findings and recommended next action to the user.
5. **Constitution & Verification Gate**: Load `.specify/memory/constitution.md` (if present). Never declare convergence unless the project's full automated verification suite (formatting, linting, static typing, unit/integration/E2E tests, and build) passes with zero warnings or failures.
6. **Live Progress Tracking**: Use a checklist tracker (e.g., `update_steps`) to reflect progress across the 6 pipeline stages and any convergence iterations.

## Pipeline Execution Flow

Execute stages 1 through 6 in order for the active `FEATURE_DIR`. If re-running on a partially completed feature, detect existing artifacts so completed early stages are not destructively overwritten unless requested in `$ARGUMENTS`.

### Stage 1 — Plan (`speckit-plan`)

- Read `.agents/skills/speckit-plan/SKILL.md`.
- If `FEATURE_DIR/plan.md` does not exist (or regeneration was requested):
  - Execute the full `speckit-plan` workflow to produce `plan.md`, `research.md`, `data-model.md`, `contracts/*`, and `quickstart.md`, including pre- and post-design constitution checks.
  - Abort if an unresolved constitution gate failure occurs.
- If `FEATURE_DIR/plan.md` already exists and regeneration was not requested, verify companion artifacts (`research.md`, `data-model.md`, `contracts/`, `quickstart.md`) exist and proceed to Stage 2.

### Stage 2 — Requirements Quality Checklist (`speckit-checklist`)

- Read `.agents/skills/speckit-checklist/SKILL.md`.
- If no custom domain checklist exists in `FEATURE_DIR/checklists/` (excluding the built-in `requirements.md`), or a new domain was requested in `$ARGUMENTS`:
  - Execute `speckit-checklist` using autonomous defaults (no interactive pause) to generate a concise, high-signal domain requirements-quality checklist (e.g., `checklists/ux.md` or `checklists/<domain>.md`), leaving generated items unchecked (`[ ]`).
- **Automated Quality Review**: Evaluate the generated checklist questions against `spec.md` and `plan.md`:
  - If any checklist question reveals a genuine ambiguity, missing edge case, or conflict in `spec.md` or `plan.md`, tighten `spec.md` / `plan.md` now before generating tasks (still leaving the custom checklist file's `[ ]` markers untouched for human review).
  - Record a brief summary of the checklist review for the final report.

### Stage 3 — Task Breakdown (`speckit-tasks`)

- Read `.agents/skills/speckit-tasks/SKILL.md`.
- If `FEATURE_DIR/tasks.md` does not exist (or `plan.md`/`spec.md` changed significantly in Stage 2 and no tasks have been marked `[X]` yet):
  - Execute `speckit-tasks` to generate an actionable, dependency-ordered, checklist-formatted `tasks.md` with explicit `data-model.md` `Entity.field` citations where applicable and comprehensive test coverage per the constitution.
- Confirm every task obeys `- [ ] T### [P?] [US#?] Description with file path`.

### Stage 4 — Cross-Artifact Analysis Loop (`speckit-analyze`)

- Read `.agents/skills/speckit-analyze/SKILL.md`.
- Repeat up to `max_analyze_passes` times:
  1. Run a strictly read-only `speckit-analyze` pass across `spec.md`, `plan.md`, `tasks.md`, `data-model.md`, and `constitution.md`.
  2. Inspect the findings report:
     - **0 CRITICAL and 0 HIGH findings**: Exit Stage 4 and proceed to Stage 5 (optionally note any LOW/MEDIUM suggestions).
     - **Any CRITICAL or HIGH findings**: Apply minimal, targeted fixes to `spec.md`, `plan.md`, `data-model.md`, or `tasks.md` to resolve every CRITICAL/HIGH finding, then increment the pass counter and re-run a fresh read-only `speckit-analyze`.
  3. If CRITICAL or HIGH findings persist after `max_analyze_passes`, STOP and present the analysis report to the user.

### Stage 5 & Stage 6 — Implement ⇄ Converge Loop (`speckit-implement` + `speckit-converge`)

- Read `.agents/skills/speckit-implement/SKILL.md` and `.agents/skills/speckit-converge/SKILL.md`.
- **Autonomous Checklist Gate Rule**: When `speckit-implement` checks `FEATURE_DIR/checklists/` and finds unchecked `[ ]` items in reviewer-owned custom checklists generated in Stage 2, display the checklist status table as required and proceed automatically (explicitly noting that invoking `speckit-loop` authorizes autonomous progression past the custom-checklist review prompt, without altering any `[ ]` markers). Still halt if `checklists/requirements.md` itself has failing items.
- Loop for `iteration = 1 .. max_converge_iterations`:
  1. **Execute `speckit-implement`**:
     - Process all remaining unchecked `[ ]` tasks in `FEATURE_DIR/tasks.md` in dependency order, respecting TDD and constitution principles.
     - Mark every completed task `[X]` in `FEATURE_DIR/tasks.md`.
     - Run the repository's full automated verification suite (formatting, linting, type-checking, build, unit/integration tests, and E2E tests). Fix all errors and warnings before moving to Step 2.
  2. **Execute `speckit-converge`**:
     - Run a strictly append-only `speckit-converge` assessment of the actual codebase against `spec.md`, `plan.md`, `tasks.md`, and `constitution.md` (verify behavior in code and tests rather than trusting checkboxes).
     - Inspect the outcome:
       - **`converged` (`✅ Converged`)**: Verify that all tasks in `tasks.md` are `[X]` and the full verification suite is green on the final state. Exit the loop and proceed to the Completion Report.
       - **`tasks_appended`**: A new `## Phase N: Convergence` section was appended to `tasks.md`. Log the appended task count and continue to the next loop iteration (back to Step 1: `speckit-implement`).
  3. If `iteration == max_converge_iterations` and `speckit-converge` still yields `tasks_appended`, STOP and report the remaining appended tasks and findings to the user.

## Completion Report

Emit a concise, structured summary covering:
- Active feature directory and spec path
- Stage-by-stage status table (`plan`, `checklist`, `tasks`, `analyze` passes, `implement`/`converge` iterations)
- Checklist summary (reviewer-owned custom checklists left `[ ]` as required + gap-review outcome)
- Tasks completed (`X / X` `[X]` in `tasks.md`)
- Full verification results (format, lint, typecheck, build, unit/integration, E2E)
- Final convergence status (`✅ Converged` or blocker summary if a safety cap was hit)

## Done When

- [ ] `plan.md` and design artifacts (`research.md`, `data-model.md`, `contracts/`, `quickstart.md`) generated and constitution-aligned
- [ ] Custom domain requirements-quality checklist created under `FEATURE_DIR/checklists/` and evaluated against spec/plan (without mutating reviewer `[ ]` markers)
- [ ] `tasks.md` generated and validated with 0 CRITICAL / 0 HIGH findings in `speckit-analyze`
- [ ] All tasks in `tasks.md` (including any Convergence phases) completed and marked `[X]`
- [ ] Full automated verification suite passes with zero errors and zero warnings
- [ ] Final `speckit-converge` pass reports `✅ Converged` leaving `tasks.md` unchanged
