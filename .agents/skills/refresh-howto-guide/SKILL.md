---
name: refresh-howto-guide
description: >-
  Use when updating the 9-step visual /how-to guide, its trilingual playbook,
  JSON-LD HowTo steps, or re-capturing annotated mobile screenshots and the
  private client PDF via scripts/generate-guide.mjs.
---

# Refresh the `/how-to` Visual Guide & Screenshots

## Files to Keep in Sync
1. `src/data/howToPlaybook.ts` — Trilingual `VISUAL_PATH_STEPS` (`title`, `subtitle`, `actions`, `ugcRuleTitle`, `ugcRuleBody`, and descriptive trilingual `imageAlt`).
2. `scripts/generate-guide.mjs` — `STEPS_META` (for the private client PDF in `client-assets/`) + Playwright capture blocks for `public/howto/path-01-input.png` through `path-09-backups.png`.
3. `src/app/how-to/page.tsx` — Bump the `?v=N` image cache-bust query string whenever screenshots are regenerated.
4. `src/app/how-to/layout.tsx` — Keep `HowToStep` JSON-LD `name` and `text` synced with any updated steps.

## Playwright Capture Guardrails (`scripts/generate-guide.mjs`)
- Always disable smooth scrolling during capture (`html, body { scroll-behavior: auto !important; }`) and hide the Next.js DevTools `N` badge (`nextjs-portal`, `[data-nextjs-toast]`).
- Use `safeClick` (`scrollIntoView({ block: 'center', behavior: 'instant' })` + `click({ force: true })`) for form controls so sticky bars never intercept clicks.
- Scope locators with `:visible` when mobile/desktop buttons share text (e.g., `Compare`, `Universities`).
- Give at least `24px–28px` top scroll offset above anchored cards so red pin `#1` is never clipped at the top edge.
- Ensure numbered red pins (`1`, `2`, `3`, `4`) in `pinsFn` match the exact order and count of `actions` in `howToPlaybook.ts`.

## Verification
1. Run `npx tsc --noEmit` (0 errors).
2. With `npm run dev` running on `http://localhost:3000`, run `node scripts/generate-guide.mjs` to regenerate all 9 PNGs and `client-assets/AL-Pathway-Finder-Client-Guide.pdf`.
3. Hard-refresh `/how-to` (`Cmd + Shift + R`) and verify pin alignment and image clarity.
