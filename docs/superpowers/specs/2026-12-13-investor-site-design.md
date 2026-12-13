# Brightside investor site: design

Date: 2026-12-13
Source of truth for business facts: `C:\Users\craft\Downloads\Pay-per-lead offer evidence and Georgia target industries (humanized v6).docx` (copy it into `content/source.docx` and a markdown extract into `content/source.md`).

## Intent

A scroll-driven, animated single-page website that tells investors the story of Brightside, a pay-per-qualified-lead service for Georgia home-service businesses. When an investor reaches the bottom they should believe two things:

1. Every part of the business (problem, service, target customer, pricing, brand, marketing) was thought through and ties into the others.
2. With real data after launch, it is a viable business.

There is no funding ask on the page yet.

## Rules of content

- **Facts about the business come from the doc.** Where the owner's earlier layout notes contradict the doc, the doc wins.
- **Section structure and headers come from the owner's layout** (below).
- **Any copy not taken directly from the doc or written by the owner** must be passed through the humanizer rules (https://github.com/blader/humanizer, SKILL.md v5.0.0, cloned locally) before it goes on the site.
- **The doc is written to the owner, not investors (owner decision 1a):** keep every number, source and claim exactly as the doc states it, but rewrite the surrounding sentences to speak to investors. That rewritten text counts as new copy: it goes through humanizer and the owner approves it section by section. Content files keep the doc's original line next to the investor version so facts can be checked.
- **Source tags (builder's call):** where the doc tags a whole row (e.g. "Business / Other") with several sources, show the row's combined tag and link each named source; do not split tags per number.
- No em dashes, no hype, no fake testimonials, no invented numbers. Every statistic shows its source tag (Gov / Academic / Business / Other) and links to the source URL from the doc.
- The "hypothesis tests" framing is approved: each test is phrased "we expected X; here is the evidence", making clear this is outside research, not experiments we ran.
- Use the doc's "stats to avoid" list: never show "62% of calls go unanswered" or "98% of texts are opened"; "$126,000 lost per year" only as directional, if at all.

## Brand

- Name: **Brightside**. Hero line: "Welcome to the Brightside, we catch the leads you drop."
- Palette (from colorhunt, exceptions allowed): red `#FF0052`, yellow `#FFD400`, green `#00C68D`, blue `#0055DA`.
- Logo: `C:\Users\craft\Downloads\atom\renders\atom_logo_transparent.png` (on dark) and `atom_logo_white.png` (on light). The logo is an atom: the business is the nucleus, customers orbit it on blue rings, figures in red, yellow and blue.
- Semantic color use (builder's call, below): red = missed/lost lead, green = caught/qualified lead, blue = Brightside/structure, yellow = highlight/money.
- Page background: dark (builder's call) so the transparent logo sits cleanly.

## Page structure

### Hero (non-scroll)
- Page is scroll-locked while the hero animation plays.
- Scene: a fake Georgia home-service business at the center. Missed customers appear around it as red dots. A hollow green circle sweeps/closes around them and pulls them into the business; each dot turns green as it is caught.
- Ends by resolving into the atom logo (owner approved this as part of the outline). Owner decision 2a: no vector redraw. The dot animation ends aligned to the layout of the real PNG render, then crossfades into it. Ship resized/compressed copies (WebP, phone and desktop sizes) of the 2 MB render. Then scrolling unlocks (with a visible scroll cue).
- Headline: "Welcome to the Brightside, we catch the leads you drop."
- Owner decision (2026-12-13): the full intro plays for everyone, including users with `prefers-reduced-motion` set.
- Backdrop: owner-supplied satellite map of metro Atlanta (`assets/georgia-map-source.png`), full-bleed, darkened, with a slow push-in during the intro.
- Provide a skip (click/keypress/scroll attempt fast-forwards) so a returning investor is not stuck.

### Intro: "Our hypothesis tests"
Text only.

### Test 1: Problem
Do businesses miss out on leads due to lack of technical ability? Data from doc section 1 (unanswered calls 44%/48%, 69% no callback, weekday vs weekend 18% vs 41%, after-hours share, voicemail <3%, online choice speed, GBP upkeep 35%, active website 41%, Google LSA missed-call billing change). Animated data visualization.

### Test 2: Service
- Animation: a circle labeled "Your business" in the middle. Around it: "customers asking AI", "customers looking for a website", "customers hitting voicemail", "customers who do not want to call", "customers who do not trust your business yet". A "Brightside" circle attaches to "Your business", then every outer circle attaches to the middle with a wobbly rope and the ropes tighten.
- Question: "Does improving digital presence and accessibility to customers increase leads?" Data from doc section 2 (speed-to-lead HBR/InsideSales, evidence per service, AI receptionist cautions, scheduling, tripwire caveats).

### Test 3: Target customer
- Question: "Which businesses pay the most for this?" Data from doc section 3 ranked table, framed as "this, this and this tells us that these are our target customers".
- 3D view: the inside of a prism with **6 panes**, one per industry: HVAC, plumbing, roofing and storm restoration, pest control and termites, damage restoration, electrical. Each pane shows what that business's storefront or job looks like, plus its key numbers (suggested price per lead, market evidence).
- Include the "approach with caution" industries briefly (roofing vetting, tree service, law, dental/medical).

### Test 4: Customer preferences
"What do our customers want to hear?" Most likely leads, not AI. Data from doc section 4 (vcita churn, ROI reasons, no long-term contracts, owners decide alone) plus the AI-preference cautions from section 2 (4 in 5 prefer a human; 83% prefer a real person).

### Test 5: MVP
"Here is the website for our MVP that demonstrates the results and how we get there." Placeholder link for now. Owner will specify the rest when this section is built.

### Test 6: Pricing
- List 1: why "pay only for qualified leads, $0 weeks are possible" stands out to small businesses (doc section 5A/5B: Fed cash-flow data, risk transfer, familiarity with LSA per-lead billing).
- The offer text, lead definition, credits, 50% rate for recovered missed calls (doc section 5).
- Suggested price per lead per industry vs market (doc sections 3 and 5D), as a data visualization.
- Cost per client under $30, so one lead at any suggested price covers it (doc gaps section).

### Test 7: Brand identity
Value proposition: "We continuously generate, recover, and deliver qualified leads to small businesses, managing the entire process while giving business owners the flexibility to be as involved as they choose." Plus the logo and what it means, and an explanation of each color.

### Test 8: Marketing campaign
Doc section 6: cold-call owners directly (owners decide alone), open with the Google missed-call charge, follow up by text and email, ask every client for referrals; call timing data; caveat that benchmarks come from B2B software sales.

### Closing (outside the tests): "What launch data will prove"
The doc's open gaps and the number we will track to settle each: pay-per-lead vs retainer profitability (none found), weekly vs monthly billing (none found), uneven income, chargebacks (lead log + recordings as defense), lead quality disputes (dispute window). Ends the page on the "viable with more data" point.

Note: not everything has to fit under a test; additional non-test sections are acceptable.

## Approaches considered

- **A. Next.js + GSAP ScrollTrigger + SVG/Canvas (chosen).** GSAP pins and scrubs each section; Canvas for hero dots and rope physics; hand-built SVG charts; CSS 3D for the 6-pane prism. Vercel-native, matches the owner's other sites. Trade-off: more custom animation code, full control.
- **B. Vite + React, same libraries.** Lighter, but more rework if more pages are added later (MVP demo, data room).
- **C. Three.js for everything.** Real 3D hero and prism, but heavier load on investors' phones and about twice the build time. Can still be added to one section later if it earns it.

Owner picked A. Owner also allows Remotion where it helps (e.g. `@remotion/player` for a timeline-based animation such as the hero, or pre-rendered video for a section too heavy to run live). Builder decides per section.

## Constraints

- Develop on localhost first; then deploy to Vercel Hobby for online testing.
- Access (owner decision 3b): open to anyone with the link, but not indexed: `noindex, nofollow` meta + `X-Robots-Tag` header + robots.txt disallow. A plain social preview card (title, logo) is fine.
- Built one section at a time, with the owner reviewing each before the next. Order: hero first, then down the page.
- Must work on desktop and phone (investors will open links on phones).
- Keep the page fast: no heavy 3D libraries unless a section is later approved for one.

## Non-goals

- No funding ask, team page, or use-of-funds section yet.
- No real MVP build in this project (placeholder link only).
- No CMS; content lives in typed data files in the repo.

## Anti-goals (failure even if it works)

- Looks AI-generated or templated: generic gradients, stock icons, hype copy, em dashes.
- Presents outside research as Brightside's own results.
- Shows a stat the doc tells us to avoid, or a number with no source.
- Animation that blocks reading (text that can't be read before it scrolls away, hero that can't be skipped).

## Left to the builder

- Exact animation timing, easing, chart forms (subject to the `dataviz` skill guidance).
- Typography (one display face, one text face; not Inter/Roboto defaults).
- The look of the fake Georgia business in the hero and the 6 industry panes (illustrated SVG, not photos), to be reviewed by the owner.
- Folder structure, component split, content data format.
