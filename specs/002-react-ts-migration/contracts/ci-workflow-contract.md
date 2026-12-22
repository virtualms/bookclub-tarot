# GitHub Actions Autobuild & Deployment Workflow Contract

**Feature**: `002-react-ts-migration` | **Date**: 2026-12-22  
**Workflow File**: `.github/workflows/deploy.yml`

---

## 1. Trigger Contract

| Event | Branch Filter | Behavior |
|---|---|---|
| `push` | `master`, `main` | Runs full quality verification, Playwright E2E + accessibility tests, builds `dist/`, uploads build artifact, and deploys `dist/` to GitHub Pages |
| `pull_request` | `master`, `main` | Runs full quality verification, Playwright E2E + accessibility tests, builds `dist/`, and uploads build artifact (does **not** deploy) |
| `workflow_dispatch` | Current ref | Manual trigger running full verification, build, and deployment |

---

## 2. Permissions & Concurrency Contract

- **Minimal Permissions**:
  - `contents: read`
  - `pages: write`
  - `id-token: write`
- **Concurrency**:
  - `group: pages`
  - `cancel-in-progress: false` (prevents cutting off an active deployment while ensuring queued `master` pushes complete cleanly in order)

---

## 3. Job Pipeline Contract

### Job 1: `verify-and-build` (`ubuntu-latest`, Node 22)
Executes sequentially; any failure aborts immediately and blocks `deploy`:
1. **Checkout**: `actions/checkout@v4`
2. **Node Setup**: `actions/setup-node@v4` (`node-version: 22`, `cache: npm`)
3. **Clean Install**: `npm ci`
4. **Full Verification & React Production Build**: `npm run verify`
   - `npm run format:check` (Prettier)
   - `npm run lint` (ESLint covering `.ts` + `.tsx` + React Hooks rules, zero warnings)
   - `npm run lint:css` (Stylelint covering `src/styles/**/*.css`)
   - `npm run typecheck` (`tsc --noEmit`, strict mode covering `.ts` + `.tsx`)
   - `npm run test` (Vitest unit, React component, integration, and `axe-core` tests)
   - `npm run build` (`tsc --noEmit && vite build` outputting static `dist/` with relative `./` asset paths)
5. **Browser E2E & WCAG AA Suite**:
   - `npx playwright install --with-deps chromium`
   - `npm run test:e2e` (runs against `vite preview` serving `dist/` across `desktop`, `tablet`, `mobile`, and `mobile-compact`)
6. **Build Artifact Upload**:
   - `actions/upload-artifact@v4` uploading `dist/` (`name: bookclub-tarot-dist`, retention 7 days) so every `master` push and PR yields an inspectable built bundle
7. **Pages Artifact Preparation** (non-PR pushes only):
   - `actions/configure-pages@v5`
   - `actions/upload-pages-artifact@v3` (`path: dist`)

### Job 2: `deploy` (`needs: verify-and-build`, non-PR pushes only)
- Environment: `github-pages`
- Step: `actions/deploy-pages@v4` publishing the verified `dist/` bundle.

---

## 4. Verification Invariants

- Target completion time: `< 5 minutes` on standard GitHub-hosted `ubuntu-latest` runners (SC-005).
- Zero manual steps required after pushing to `master`.
- Static output in `dist/` MUST resolve all assets cleanly from both `/` and `/<repo-name>/` (`base: './'` + `public/.nojekyll`).
