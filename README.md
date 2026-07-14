# Izzy Concepts — Trading Education Site

Phase 1: the **Trading Academy** — a structured, progressive curriculum for retail traders (forex, gold, indices), plus the site shell for the upcoming Broker and Prop Firm sections.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · MDX (via `next-mdx-remote`) · deployed on Vercel.

## Setup

```bash
npm install
npm run dev        # development server on http://localhost:3000
npm run build      # production build (runs asset generation first)
npm start          # serve the production build
npm run assets     # regenerate search index + cheat-sheet PDFs only
```

Requires Node 20+.

**Environment:** set `NEXT_PUBLIC_SITE_URL` (e.g. `https://izzyconcepts.com`) in Vercel → Project → Environment Variables. It drives canonical URLs, Open Graph, sitemap and JSON-LD. Falls back to `https://izzyconcepts.com` if unset.

## Deploying to Vercel

Import the repo in Vercel — zero config needed. The `prebuild` script regenerates `public/search-index.json` and the cheat-sheet PDFs on every build, so content changes are always reflected.

## Project structure

```
app/                    Routes (App Router)
  academy/              Curriculum overview page
  academy/[slug]/       Lesson pages (SSG from MDX)
  academy/glossary/     Searchable/filterable glossary
  brokers|prop-firms|blog/   Phase 2/3 placeholders
components/
  academy/              Lesson list, prereq banner, mark-complete, prev/next
  mdx/                  Components usable inside lessons (see below)
  progress/             localStorage progress tracking (provider, bars)
  search/               Full-text search dialog (Ctrl+K)
content/
  lessons/*.mdx         The 12 lessons — one file per lesson
  glossary.json         Glossary terms (also feeds search + glossary page)
lib/                    Lesson loader, tiers, site config
scripts/build-assets.mjs   Generates search index + PDFs (runs on prebuild)
public/cheatsheets/     Generated PDFs (one per tier)
```

## How to add a new lesson

1. **Create the MDX file** in `content/lessons/`, e.g. `content/lessons/my-lesson.mdx`. The filename becomes the URL slug (`/academy/my-lesson`).

2. **Add frontmatter** — all fields except `prerequisites` are required:

   ```yaml
   ---
   title: "My Lesson"
   description: "One-sentence summary shown on cards and in metadata."
   tier: intermediate          # beginner | intermediate | advanced
   order: 13                   # position in the curriculum (unique)
   prerequisites: ["order-types"]   # slugs of lessons this builds on
   ---
   ```

3. **Write the body** in Markdown/MDX. Available components (no imports needed):
   - `<Callout type="info|tip|warning" title="…">…</Callout>`
   - `<KeyTakeaways>…bullet list…</KeyTakeaways>` — end every lesson with one
   - `<CandlestickDiagram />`, `<RiskRewardVisualiser />`, `<SessionClock />`
   - GFM tables are supported and scroll horizontally on mobile automatically.

4. **Respect the ordering rule.** Every prerequisite must have a *lower* `order` than the lesson that lists it. This is validated at build time — a violation **fails the build** with a clear error, so an out-of-order curriculum can never ship.

5. Run `npm run assets` (or just `npm run build`) so the search index picks up the new lesson. Reading time, prev/next navigation, progress tracking, sitemap and JSON-LD are all derived automatically.

To add a glossary term, append to `content/glossary.json` and rerun `npm run assets`.

## How the curriculum ordering is enforced

- **Build time:** `lib/lessons.ts` throws if any lesson's prerequisite doesn't come before it.
- **UI:** lessons whose prerequisites aren't complete render dimmed with a lock and a "Complete X first" note; every lesson page opens with a prerequisites banner; and the **Mark complete** button is disabled until prerequisites are done. Content itself stays readable (deliberate: SEO + respect for readers who already know the basics).

## Progress tracking

Stored in `localStorage` under `izzy-academy-progress-v1` (array of completed slugs). No auth in phase 1; swapping the internals of `components/progress/ProgressProvider.tsx` for an API call is the intended upgrade path when accounts arrive.

## Notes

- **Dark mode** is the default; the toggle (next-themes, class strategy) persists the choice.
- **Search** (Ctrl+K or the header button) runs client-side against `public/search-index.json`, fetched lazily on first open.
- **Risk warning** lives in `lib/site.ts` and renders permanently in the footer.
