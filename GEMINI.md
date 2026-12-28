# A/L Pathway Finder — Workspace Rules (`zcore.randunu.com`)

## 1. Architecture & Static Export
- Stack: Next.js 16 + React 19 + Tailwind CSS v4 (`output: 'export'`, deployed to Cloudflare Assets `./out` via `wrangler.jsonc`).
- Every static page and metadata route (`page.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`) MUST declare `export const dynamic = 'force-static'`. Dynamic routes (`/degrees/[code]`, `/universities/[slug]`, `/blog/[slug]`) MUST also declare `export const dynamicParams = false` and `generateStaticParams()`.
- Do NOT edit `AGENTS.md` (managed by Next.js).
- Keep `suppressHydrationWarning` on `<html lang="en" suppressHydrationWarning>` in `src/app/layout.tsx` to prevent browser-extension hydration errors.
- Privacy invariant: 100% client-side computation — never persist or transmit a student's A/L results to any server.

## 2. Theme, Layout Widths & Mobile UX
- **Light Mode Only**: Keep `:root { color-scheme: light; }` in `src/app/globals.css`. Do NOT add `prefers-color-scheme: dark` overrides.
- **Container Widths**:
  - App pages (`Navbar`, `/`, `HomeSeoFaq`, `Footer`, `/how-to`, `/ugc-handbook`): `mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8`.
  - Editorial blog pages: `/blog` index uses `max-w-6xl`; `/blog/[slug]` uses `max-w-4xl` with a `max-w-3xl` header and reading column.
- **Mobile Header (`390px`)**: Keep `Navbar` on a single row — truncate/compact brand title, icon-only Blog pill below `sm`, and compact `EN | සිං | தமி` pills.
- **Glass & Overlays**: Keep `.glass-floating` opaque `#ffffff` (avoid nested `backdrop-filter` over blurred cards). Use `SoftSelect` (Portal to `document.body`, `z-[9999]`, upward flip) for dropdowns and 1-tap segmented pills (`A B C S W`) for O/L grades.

## 3. Images & Descriptive Trilingual `alt` Text
- Whenever creating or adding ANY image (blog covers, `/how-to` screenshots, UI visuals), ALWAYS provide descriptive, keyword-natural trilingual `alt` / `imageAlt` text (`en`, `si`, `ta`) describing what the visual shows — never duplicate the title or leave `alt` generic/empty.
- **Blog Cover Style**: `16:9` widescreen (`1200px` wide JPEG in `public/blog/`), flat-editorial geometric illustration on a soft lavender-white backdrop (`#F4F1FF`) with deep indigo (`#1A172B`), periwinkle (`#6258DC`), teal (`#0E8A96`), emerald (`#179B63`), and amber (`#E69A28`) accents, and **zero text or letters** in the artwork.

## 4. Trilingual & Sri Lankan UGC Domain Standards
- All user-facing UI and content must support `en` (English), `si` (natural, student-friendly Sinhala keeping Uni-Codes and standard acronyms like `MBBS`, `IT`, `NVQ`, `SLIATE`, `NCoE`, `IESL`, `SLMC` readable), and `ta` (Tamil).
- **UGC Accuracy Guardrails**:
  - Minimum UGC baseline: 3 `S` passes in one sitting + `>= 30%` in Common General Test (within 3 attempts).
  - Section 1.7 ("Free Education Once"): Full-time internal registration at State Uni, NCoE, UNIVOTEC, Ocean Uni, or KDU Cadet disqualifies future UGC admission; SLIATE/ITUM/NAITA allow official withdrawal within 60 days.
  - Always direct students to verify final deadlines and Gazette criteria on official portals (`ugc.ac.lk`, `doenets.lk`, `ncoe.moe.gov.lk`, `sliate.ac.lk`, `dtet.gov.lk`, `studentloans.mohe.gov.lk`).

## 5. SEO & Structured Data
- Enforce a single `<h1>` per page (Navbar brand uses `<span>`, never `<h1>`).
- Never emit duplicate `FAQPage` JSON-LD on the same URL (`layout.tsx` owns `WebSite` + `WebApplication`; `HomeSeoFaq.tsx` owns `/` `FAQPage`; `/blog/[slug]` owns `Article` + `FAQPage`).
- Keep `public/_headers` serving `/sitemap.xml` as `application/xml` and `/robots.txt` as `text/plain`.
- Wire every new public route into `src/app/sitemap.ts` and `src/components/Footer.tsx`.
- Keep `client-assets/`, `raw-pdfs/`, `.venv/`, and `out/` gitignored.

## 6. Verification
- Always run `npx tsc --noEmit` after edits and confirm 0 errors. (If `npm run build` hits sandbox loopback `EPERM 127.0.0.1` on Turbopack, instruct the user to run `npm run build` in their local terminal.)
