# Brightside Investor Site: Foundation + Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up the Next.js site with brand, content model, noindex, an ordered shell of every section, and a finished hero animation, runnable on localhost and deployable to Vercel Hobby.

**Architecture:** Single-page Next.js App Router site. Each story section is its own component under `components/sections/`, fed by typed content files under `content/`. The hero is a Canvas animation driven by pure, unit-tested simulation functions (`lib/hero/`), wrapped in a gate component that locks scroll until the animation ends or is skipped, then crossfades to the real PNG logo. Later sections (Tests 1 to 8, closing) get their own plans once the owner reviews this one.

**Tech Stack:** Next.js (latest, App Router, TypeScript), GSAP + `@gsap/react` (ScrollTrigger used from next plan on), Vitest + Testing Library, Playwright, `sharp` (asset script), `next/font/google`. Remotion allowed later per section; not used in this plan.

**Spec:** `docs/superpowers/specs/2026-12-13-investor-site-design.md`

## Global Constraints

- Business facts come only from `C:\Users\craft\Downloads\Pay-per-lead offer evidence and Georgia target industries (humanized v6).docx`; where layout notes contradict it, the doc wins.
- Any copy not from the doc or the owner goes through humanizer rules (`C:\Users\craft\AppData\Local\Temp\claude\s\901184675966\scratchpad\humanizer\SKILL.md`; re-clone https://github.com/blader/humanizer if missing) before it ships.
- No em dashes (`—`) anywhere in rendered copy. No hype, no fake testimonials, no invented numbers.
- Banned stats: "62%" unanswered-calls claim, "98%" text-open claim. "$126,000" only if labeled directional.
- Palette: red `#FF0052` (missed lead), yellow `#FFD400` (highlight/money), green `#00C68D` (caught lead), blue `#0055DA` (Brightside/structure). Dark page background.
- Logo: real PNG renders only (`C:\Users\craft\Downloads\atom\renders\atom_logo_transparent.png`, `atom_logo_white.png`), never redrawn.
- Hero headline, verbatim from owner: "Welcome to the Brightside, we catch the leads you drop."
- Site is open by link but not indexed: `noindex, nofollow` meta, `X-Robots-Tag: noindex, nofollow` header, `robots.txt` disallow all.
- Must work on desktop and phone (test at 1440x900 and 390x844).
- Honor `prefers-reduced-motion`.

## Review Focus

1. Investor returns to the page or scrolls/clicks during the hero: the hero must fast-forward, never leave the page stuck locked. (Task 5, `skip unlocks scroll`)
2. Reduced-motion users: final frame shown and scroll unlocked on load. (Task 5, `reduced motion shows logo and unlocks`)
3. Phone portrait viewport: business, dots and logo all fit on screen, no horizontal scroll. (Task 5, `hero fits phone viewport`)
4. Page reloaded while scrolled down (browser restores scroll position): hero must not lock a page the user is already past. (Task 5, `no lock when loaded below hero`)
5. Rendered copy sneaks in an em dash or banned stat: caught by a test, not by eye. (Task 3, `copy guard`)

---

### Task 1: Scaffold, noindex, git

**Files:**
- Create: project via `create-next-app` in `C:\Users\craft\brightside-investor-site` (keep existing `docs/`)
- Create: `app/robots.ts`, `vitest.config.ts`, `playwright.config.ts`, `e2e/noindex.spec.ts`, `.gitignore` additions (`.vercel`, `test-results`)
- Modify: `next.config.ts` (headers), `app/layout.tsx` (metadata)

**Interfaces:**
- Produces: `npm run dev` (port 3000), `npm test` (vitest), `npm run e2e` (playwright, starts dev server via `webServer`).

- [ ] **Step 1:** `npx create-next-app@latest . --ts --app --eslint --no-tailwind --src-dir=false --import-alias "@/*" --use-npm` (answer prompts to keep `docs/`). Then `npm i gsap @gsap/react` and `npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @playwright/test sharp` and `npx playwright install chromium`.
- [ ] **Step 2: Write failing e2e test** `e2e/noindex.spec.ts`:

```ts
test('page is not indexable', async ({ page, request }) => {
  const res = await page.goto('/');
  expect(res!.headers()['x-robots-tag']).toBe('noindex, nofollow');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Disallow: \//);
});
```

- [ ] **Step 3:** Run `npm run e2e -- noindex` → FAIL (no header).
- [ ] **Step 4:** Add `headers()` in `next.config.ts` for source `/:path*` with `X-Robots-Tag: noindex, nofollow`; `metadata.robots = { index: false, follow: false }` and `title: 'Brightside'` in `app/layout.tsx`; `app/robots.ts` returning `{ rules: { userAgent: '*', disallow: '/' } }`.
- [ ] **Step 5:** Run `npm run e2e -- noindex` → PASS.
- [ ] **Step 6:** `git init`, commit "chore: scaffold next app with noindex".

### Task 2: Brand tokens, fonts, logo assets, section shell

**Files:**
- Create: `scripts/build-logo-assets.mjs`, `public/brand/atom-{512,1024}.webp`, `public/brand/atom-white-1024.webp`, `app/brand.css`, `components/sections/SectionShell.tsx`, `content/sections.ts`, `tests/sections.test.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`

**Interfaces:**
- Produces: CSS vars `--red #FF0052`, `--yellow #FFD400`, `--green #00C68D`, `--blue #0055DA`, `--bg`, `--fg`; font vars `--font-display`, `--font-text`.
- Produces: `SECTIONS: { id: string; kind: 'intro'|'test'|'closing'; number?: number; title: string }[]` in `content/sections.ts`.
- Produces: `<SectionShell id title number? children>` wrapper every later section uses.

- [ ] **Step 1: Write failing test** `tests/sections.test.tsx`: `SECTIONS.map(s=>s.id)` equals `['intro','problem','service','target-customer','customer-preferences','mvp','pricing','brand-identity','marketing-campaign','closing']`; tests numbered 1..8 in that order; rendering `app/page.tsx` yields an element with each id in DOM order.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement. Titles: intro "Our hypothesis tests"; tests "Problem", "Service", "Target customer", "Customer preferences", "MVP", "Pricing", "Brand identity", "Marketing campaign"; closing "What launch data will prove". Each shell renders a placeholder line "Coming next." Fonts via `next/font/google`: display `Bricolage Grotesque`, text `Instrument Sans`. `scripts/build-logo-assets.mjs` uses sharp to resize both renders to WebP (quality 82) at 512 and 1024; run it via `npm run assets`.
- [ ] **Step 4:** `npm test` → PASS; confirm `public/brand/atom-1024.webp` < 200 KB.
- [ ] **Step 5:** Commit "feat: brand tokens, logo assets, section shell".

### Task 3: Content model, sources, copy guard

**Files:**
- Create: `scripts/extract-sources.mjs`, `content/sources.json`, `content/types.ts`, `lib/copyGuard.ts`, `tests/copyGuard.test.ts`, `content/source.md`

**Interfaces:**
- Produces in `content/types.ts`:
  - `type SourceTag = 'Gov'|'Academic'|'Business'|'Other'|'Unsourced'`
  - `type Source = { name: string; url: string }`
  - `type Stat = { id: string; docLine: string; investorLine: string; tags: SourceTag[]; sources: Source[] }`
- Produces `content/sources.json`: `Record<linkText, url>` from the docx hyperlinks.
- Produces `checkCopy(text: string): string[]` (list of violations) in `lib/copyGuard.ts`.

- [ ] **Step 1:** `scripts/extract-sources.mjs` runs `pandoc <docx> -t gfm --wrap=none`, writes `content/source.md`, and parses every `[text](url)` into `content/sources.json`. Run it; expect ~87 entries.
- [ ] **Step 2: Write failing test** `tests/copyGuard.test.ts`:

```ts
expect(checkCopy('We catch leads — fast')).toContain('em dash');
expect(checkCopy('62% of calls go unanswered')).toContain('banned stat: 62%');
expect(checkCopy('98% of texts are opened')).toContain('banned stat: 98%');
expect(checkCopy('$126,000 lost per year')).toContain('126k needs "directional"');
expect(checkCopy('Welcome to the Brightside, we catch the leads you drop.')).toEqual([]);
```

Plus test `copy guard`: walk every exported string in `content/**/*.ts` (import modules, collect strings recursively) and assert `checkCopy` returns `[]` for all `investorLine` / title / body strings.
- [ ] **Step 3:** `npm test` → FAIL. **Step 4:** implement `checkCopy`. **Step 5:** `npm test` → PASS. **Step 6:** Commit "feat: content model, source map, copy guard".

### Task 4: Hero simulation (pure functions)

**Files:**
- Create: `lib/hero/sim.ts`, `lib/hero/logoAnchors.ts`, `tests/hero.sim.test.ts`

**Interfaces:**
- Produces in `lib/hero/sim.ts`:
  - `type Dot = { x: number; y: number; color: 'red'|'green'; caught: boolean }`
  - `const HERO_DURATION_MS = 5800`
  - `const PHASES = { spawn: [0, 1500], sweep: [1500, 4000], settle: [4000, 5000], crossfade: [5000, 5800] }`
  - `createDots(seed: number, count: number): Dot[]`: positions in normalized space [0,1]², all red, kept outside radius 0.12 of center (0.5,0.5), all inside radius 0.48.
  - `ringRadius(tMs: number): number`: 0.55 before sweep, eases to 0.12 by end of sweep, holds after.
  - `frame(dots: Dot[], tMs: number): Dot[]`: pure. A dot is caught once its distance from center ≥ `ringRadius(t)` (ring has passed it) during sweep; caught dots turn green and lerp toward center; during settle, caught dots lerp onto `LOGO_ANCHORS[i % LOGO_ANCHORS.length]`.
  - `crossfadeAlpha(tMs: number): number` 0 before crossfade, 1 at/after 5800.
- Produces in `lib/hero/logoAnchors.ts`: `LOGO_ANCHORS: {x:number;y:number}[]`, normalized figure centers measured on the 2048px render: (0.22,0.19),(0.49,0.14),(0.81,0.22),(0.39,0.32),(0.31,0.51),(0.70,0.49),(0.60,0.67),(0.18,0.78),(0.52,0.85),(0.78,0.82). Nucleus (0.49,0.49). Builder re-measures against the image and corrects if off by > 0.02.

- [ ] **Step 1: Write failing tests** `tests/hero.sim.test.ts`:
  - `createDots(1, 24)` is deterministic (same seed → equal arrays), length 24, all red, all within 0.12..0.48 of center.
  - `ringRadius(0) === 0.55`, `ringRadius(4000) ≈ 0.12`.
  - `frame(dots, 1000)` → all red; `frame(dots, 4000)` → all green and caught.
  - `frame(dots, 5000)` → dot i within 0.01 of `LOGO_ANCHORS[i % 10]`.
  - `crossfadeAlpha(4999) === 0`, `crossfadeAlpha(5800) === 1`.
- [ ] **Step 2:** FAIL. **Step 3:** implement (seeded RNG: mulberry32). **Step 4:** PASS. **Step 5:** Commit "feat: hero simulation".

### Task 5: Hero canvas, gate, crossfade

**Files:**
- Create: `components/hero/HeroCanvas.tsx`, `components/hero/HeroGate.tsx`, `components/hero/FakeBusiness.tsx`, `components/hero/Hero.module.css`, `e2e/hero.spec.ts`
- Modify: `app/page.tsx` (hero first, above `intro`)

**Interfaces:**
- Consumes: Task 4 `createDots`, `frame`, `ringRadius`, `crossfadeAlpha`, `HERO_DURATION_MS`, `LOGO_ANCHORS`.
- Produces: `<Hero />` with `data-hero-state="playing"|"done"` on its root and `<html data-scroll-locked="true">` while locked.

Behavior:
- Square stage = `min(90vw, 80vh)`, centered. Canvas draws dots (red `#FF0052` / green `#00C68D`, radius scaled to stage) and the hollow green ring (`ringRadius`). `FakeBusiness` is an inline SVG storefront at center, sized to nucleus area, fades out during settle. Sign reads a generic trade, not a business name ("Heating & Air", small "Georgia" under it), so it can't be mistaken for a real company.
- At `crossfadeAlpha` the PNG `/brand/atom-1024.webp` (512 on < 600px wide) fades in over the canvas, same box, so dots land on its figures.
- Headline (verbatim) fades in under the stage at 5000ms; scroll cue "Scroll" with a down chevron appears at done.
- Gate: on mount, if `window.scrollY > 0` or reduced motion → state done immediately (no lock). Else lock (`overflow:hidden` on html, set `data-scroll-locked`). `wheel`, `touchmove`, `keydown`, `pointerdown` during play → jump t to `HERO_DURATION_MS` (fast-forward to final frame), state done, unlock. Remove listeners on done/unmount.

- [ ] **Step 1: Write failing e2e tests** `e2e/hero.spec.ts`:
  - `plays then unlocks`: goto `/`; `html[data-scroll-locked="true"]` present; within 8s `[data-hero-state="done"]` and attribute removed; `window.scrollBy(0,800)` changes `scrollY`.
  - `skip unlocks scroll`: goto `/`, `page.mouse.wheel(0,400)` at 500ms → `[data-hero-state="done"]` within 1s.
  - `reduced motion shows logo and unlocks`: `page.emulateMedia({ reducedMotion: 'reduce' })` before goto; done immediately, logo img visible (opacity 1).
  - `hero fits phone viewport`: viewport 390x844; stage bounding box within viewport; `document.documentElement.scrollWidth <= 390`.
  - `no lock when loaded below hero`: goto `/#problem` → no `data-scroll-locked`.
  - Headline text equals exactly "Welcome to the Brightside, we catch the leads you drop."
- [ ] **Step 2:** `npm run e2e -- hero` → FAIL. **Step 3:** implement (requestAnimationFrame loop; canvas sized with devicePixelRatio). **Step 4:** PASS.
- [ ] **Step 5:** Screenshot desktop at t=1s, 3s, done and phone at done into `C:\Users\craft\brightside-investor-site\review\`; check visually that dots land on logo figures. Adjust `LOGO_ANCHORS` if not.
- [ ] **Step 6:** Commit "feat: hero animation with scroll gate".

### Task 6: Owner review on localhost, then Vercel Hobby preview

- [ ] **Step 1:** `npm test && npm run e2e && npm run build` all green.
- [ ] **Step 2:** Run `npm run dev`, give owner `http://localhost:3000` and the review screenshots. Collect changes; loop back to Task 5 for any.
- [ ] **Step 3:** After owner says go, ask before deploying, then `vercel` (preview, Hobby) from the project root; give owner the preview URL. Verify `curl -I <url>` shows `x-robots-tag: noindex, nofollow`.
- [ ] **Step 4:** Commit any fixes; write next plan (Intro + Test 1 Problem).
