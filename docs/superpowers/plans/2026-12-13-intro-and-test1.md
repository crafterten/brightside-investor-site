# Intro + Test 1 (Problem) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (owner chose native). Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the Intro and Test 1 placeholders with real copy and a scroll-scrubbed data story.

**Architecture:** Scrollytelling: a sticky visual panel next to (desktop) or above (phone) a column of six step cards that scroll normally. GSAP ScrollTrigger maps scroll through each card to `progress ∈ [0,6]`; a pure function `problemVisual(progress)` returns the state of a 100-cell grid and two bar sets, and the SVG renders that state. Text is plain DOM, so it reads without JS.

**Tech Stack:** as foundation plan; adds `gsap/ScrollTrigger` via `@gsap/react` `useGSAP`.

**Spec:** `docs/superpowers/specs/2026-12-13-investor-site-design.md` (Test 1 + Intro sections; owner approvals 2026-12-13 below).

## Global Constraints

- Owner-approved Test 1 question (humanized): "Do small home-service businesses lose leads they already have because they can't answer every call or keep up online?"
- Frames align with scroll (scrubbed, reversible), not time-based.
- Every number appears exactly as in the doc row; every source URL is the doc row's own URL (the doc reuses short names like "ServiceTitan" for different pages).
- Never combine stats from different datasets into a new number (no 48% x 69%). Step 2 uses a fresh grid of 100 missed calls.
- New copy passes humanizer rules and `checkCopy`.
- Colors: red missed, green answered/caught, yellow highlight, blue Brightside/structure.

## Review Focus

1. Fast scroll or jump past the section (anchor link, page down): visual must land in the right state, not stuck mid-transition. (Task 2, `progress clamps`)
2. Scrolling back up: visual reverses. (Task 2, `reversible`)
3. Phone portrait: sticky visual and card text both readable, nothing overlaps. (Task 2 e2e `test1 phone layout`)
4. JS off: all six cards and their sources readable. (Task 2 e2e `test1 without js`)
5. A source link that isn't in the doc. (Task 1, `every url is in the doc`)

---

### Task 1: Content for Intro and Test 1

**Files:** Create `content/intro.ts`, `content/test1.ts`, `tests/content.test1.test.ts`

**Interfaces:** Produces `INTRO: { title: string; body: string[] }`; `TEST1: { question: string; steps: ProblemStep[]; result: { verdict: string; note: string } }` with `ProblemStep = { id: string; visual: 'grid-missed'|'grid-callback'|'week'|'voicemail'|'online'|'lsa'; headline: string; detail?: string; stats: Stat[] }`.

- [ ] Test: 6 steps in the order above; every `Stat.sources[].url` occurs in `content/source.md`; every `docLine` occurs verbatim in a `content/source.md` table row (after stripping markdown escapes); question equals the approved text.
- [ ] Run → FAIL; write content; run → PASS (copy guard also runs on these files); commit.

### Task 2: Scrolly section

**Files:** Create `lib/test1/visual.ts`, `tests/test1.visual.test.ts`, `components/sections/ProblemSection.tsx`, `components/sections/ProblemSection.module.css`, `components/sections/IntroSection.tsx`, `e2e/test1.spec.ts`; Modify `components/sections/StorySections.tsx` (render Intro/Problem instead of placeholders).

**Interfaces:** `problemVisual(progress: number): { cells: CellState[]; bars: { label: string; value: number; color: string }[]; caption: string|null }`, `CellState = 'idle'|'red'|'green'|'yellow'|'dim'`. Steps: 0..1 grid-missed (cells turn red in order until 48 red), 1..2 grid-callback (100 red, then 31 turn green "called back", 69 stay red), 2..3 week (bars weekday 18 / weekend 41, grid dims), 3..4 voicemail (3 of 100 yellow), 4..5 online (bars 85 / 35 / 41), 5..6 lsa (caption + bar 65.9).

- [ ] Unit tests: `progress clamps` (−1 → same as 0, 9 → same as 6); at 1.0 exactly 48 red; at 2.0 exactly 69 red and 31 green; at 4.0 exactly 3 yellow; `reversible` (state at 0.5 after visiting 5 equals fresh 0.5, pure fn).
- [ ] e2e: scroll to each card's middle → `[data-test1-step]` attribute equals that step index; `test1 phone layout` at 390x844 (visual box and active card don't overlap); `test1 without js` all 6 cards visible with source links.
- [ ] Implement; screenshot each step desktop + phone to `review/`; commit.

### Task 3: Review on localhost
- [ ] Full suite + lint + build green; owner reviews localhost.
