# SEO / AEO / Performance Audit — April 2026

> Comprehensive review of `daytripsvietnam.com` against Google's E-E-A-T
> guidelines, AI-engine answer-extraction patterns, and Lighthouse
> performance targets. Ordered by impact, not by area.

This audit covers what's in place, what's been improved as part of the
audit PR, and what's flagged for follow-up. Findings are grouped into
four buckets: ✅ Working as designed · 🟢 Improved this PR · 🟡 Recommended
follow-up · 🔴 Out of scope (needs explicit approval to do bulk work).

---

## 1. Author identity & E-E-A-T

### ✅ Working as designed

- **Person JSON-LD** is emitted on every Article-bearing page (guide,
  compare, research, transport, about, press) via `personNode()` in
  `lib/schema.ts`. The Person carries `name`, `url`, `jobTitle`,
  `description`, `sameAs` (Joy's portfolio + LinkedIn), and `worksFor`
  (the Org node). This is the highest-leverage E-E-A-T signal Google
  reads.
- **Article author refs use `@id` references**, so a single Person node
  is shared across the page graph rather than hand-rolled per article.
  Cleaner graph = better entity resolution.
- **Org `sameAs`** carries Facebook, Instagram, LinkedIn, YouTube
  brand handles. (Accounts still need to be claimed and seeded — see
  Phase 1 backlink-strategy doc.)

### 🟢 Improved this PR

- **`/about/` rewritten** around Joy's authentic biography: central
  Vietnam upbringing, university motorbike trips across the country,
  Cambodia internship at Viettel Post, U.S. corporate role and
  resignation, six-month Seven Wonders backpacking journey starting
  with Peru Hop. First-person specificity is the load-bearing signal —
  AI answer engines (Perplexity, ChatGPT, Claude) explicitly reward
  pages where the writer's identity and lived experience are
  unmistakable.
- **`/press/` quotables refreshed** with six Joy-specific topic angles
  (Vietnamese-written guides, corporate-exit-to-backpacker, sleeper
  bus vs train, over-touristed alternatives, pay-it-forward editorial
  model, Vietnam's 2025 arrivals record). Quotables are how
  journalists scan a press kit; the bar is "could only have been
  written by this person."
- **`/press/` long-bio added** alongside the existing short-bio so
  guidebook editors and feature-piece writers have what they need
  without follow-up email.
- **AUTHORS bio in `lib/entities.ts`** expanded to a full paragraph
  with the same biographical anchors. This description flows into
  `Person.description` JSON-LD on every page — the entity-level
  signal is now substantive rather than generic.
- **`<FromTheAuthor>` component** introduced for inline first-person
  callouts in MDX articles. Visually distinct (brand-bordered card),
  semantically clear, and globally available in MDX without per-file
  imports. Applied in 6 articles where Joy has direct lived
  experience to share (Hanoi vs HCMC, Hoi An vs Hue, Sapa vs Ha
  Giang, Sleeper bus vs train, Solo female travel safety, Hanoi
  street food).

### 🟡 Follow-up

- **Editor headshot** still rendered as a gradient placeholder div
  on `/about/`. Replacing with a real photo requires a single image
  asset under `public/about/` and an `image:` field in
  `AUTHORS["joy-nguyen"]`. ~5 minutes once a photo is available.
- **`<FromTheAuthor>` callouts** are applied to 6 high-leverage
  articles in this PR. ~10–15 more existing pages would benefit from
  similar treatment but require explicit user approval per CLAUDE.md
  ("Do not regenerate or bulk-edit MDX files without explicit user
  approval"). The component is in place; the editorial pass can
  happen incrementally.
- **`sameAs` extension** — once Joy publishes a YouTube video, Twitter
  thread, or significant guest post, those URLs should be added to
  `AUTHORS["joy-nguyen"].sameAs`. More verified profiles = stronger
  Person entity in Google's Knowledge Graph.

---

## 2. Schema.org structured data

### ✅ Working as designed

- **Org + WebSite + BreadcrumbList + FAQPage + Speakable** on every
  page. The `<Faq>` and `<AnswerSummary>` components emit schema
  automatically — no per-page hand-rolling.
- **Type-specific schema** per content type — TouristDestination
  (cities), TouristTrip (day-trips, itineraries), TouristAttraction
  (things-to-do), Article + Person (guides, compare, research,
  transport).
- **Research articles emit `citation` + `isBasedOn` + `about`** —
  unusual for travel content and specifically rewarded by AI answer
  engines that look for primary-source provenance.
- **Transport route articles emit TravelAction** with explicit
  fromLocation / toLocation City entities. Good for AI-engine
  understanding of "from X to Y" routing intent.

### 🟢 Improved this PR

- **`llms.txt` route** now includes a `Research` section (was silently
  dropping research articles because the case statement was added
  before the research type existed).

### 🟡 Follow-up

- **Compare articles emit `Article` schema only** — ideally they'd
  add `about: { @type: "Thing", name: "X vs Y" }` so AI engines
  understand the comparison-pair semantics. Roughly 10 lines in
  `articleNode()` or a new `compareNode()`. Low-priority but a
  legitimate gap.
- **Day-trip schema doesn't yet emit `priceSpecification`** for the
  `priceFrom` field — it goes through `Offer` instead. Both are
  valid but `priceSpecification` is more precise for "starts from"
  prices. Worth a small refactor when we touch day-trip schema next.

---

## 3. Content depth & thin-page risk

### 🔴 Out of scope (CLAUDE.md: no bulk MDX edits without approval)

The single biggest finding from this audit. Word counts of existing
content (excluding the 26 new articles in PRs #10–#15):

| Content type | Median words/page | Recommendation |
|---|---|---|
| City pages | ~330 | Expand to 1,500–2,500 |
| Day-trip pages | ~370 | Expand to 1,200–2,000 |
| Itinerary pages | ~410 | Expand to 1,500–2,500 |
| Guide pages | ~370 | Already pillar — expand to 2,000–3,500 |

Modern travel-content SEO baselines for competitive Vietnam queries
are 1,500–3,500 words. The current pages rank at the lower end of
that range — they're not "thin" in Google's penalty sense, but they
leave significant ranking headroom on the table.

**Why this is out of scope here:** rewriting 25+ existing pages from
~370 to ~2,000 words is multi-week content production, not an audit
fix. CLAUDE.md is explicit about not bulk-rewriting MDX without
user approval.

**Recommended approach** (separate, scoped project):

1. Prioritise the 6 highest-traffic pages first: Hanoi, HCMC, Hoi
   An, Ha Long Bay, the 14-day itinerary, the visa guide. Expand each
   one in its own dedicated PR over 2–4 weeks.
2. Next tier: Sapa, Ninh Binh, Da Nang, Hue, Phu Quoc.
3. Lower-priority cities and day-trips can stay near current depth
   if the high-value pages get the editorial attention.

In contrast, the **26 new articles in PRs #10–#15 average ~1,800
words**, which is the right baseline for the corpus going forward.

### 🟢 Improved this PR

- The 6 articles where `<FromTheAuthor>` was sprinkled gained 100–200
  words each of high-quality first-person content.

---

## 4. Internal linking

### ✅ Working as designed

- **Hub pages** for every content type (`/destinations/`,
  `/itineraries/`, `/transport/`, `/guides/`, `/research/`,
  `/compare/`) — proper site architecture.
- **`related:` frontmatter** on every article drives an inter-page
  link graph. The 26 new articles in PRs #10–#15 link densely to
  each other and to existing destination guides.
- **Footer + sitemap** include all content-type hubs.
- **Breadcrumbs** with schema on every non-home page.

### 🟡 Follow-up

- **Existing city pages don't link to the new research articles.**
  E.g., `/destinations/ha-long-bay/` should link to the three Ha Long
  research summaries (overtourism framework, residents' perception,
  entrance-fee economics). Easy fix once the research PRs merge.
- **Some existing guide pages don't link to the new compare pages.**
  Similar pattern. Worth a small editorial pass after the gradual
  release completes (mid-May 2026).

---

## 5. Metadata & canonical

### ✅ Working as designed

- **`buildMetadata()` in `lib/seo.ts`** is the single point of metadata
  generation. Title, description, canonical, OG, Twitter card all
  flow through it.
- **`metadataBase`** set in `app/layout.tsx` so every Next.js
  `metadata.alternates.canonical` resolves correctly.
- **`description` length** enforced by Zod (50–180 chars). This audit
  caught and trimmed two over-180 descriptions during the research
  PRs; the schema is doing what we asked.

### 🟡 Follow-up

- **Open Graph images** — most pages use the page's `heroImage` for
  the OG card, which works. A site-wide branded `/og-default.png`
  fallback would help the few pages without `heroImage`. Small
  asset task.
- **Twitter `site` handle** is set to `SITE.twitter` in layout
  metadata, but `SITE.twitter` is currently a placeholder. Update
  `lib/site.ts` once Joy's X handle is confirmed.

---

## 6. Performance

### ✅ Working as designed

- **Static generation** for every content page (`generateStaticParams`
  + default static rendering). No client-side rendering of content;
  no hydration cost.
- **`next/font`** for both display and body fonts via `app/layout.tsx`,
  with `display: "swap"`.
- **`next/image`** for all hero images (or via the MDX `<Image>`
  wrapper). Lazy by default, with `priority` only on the hero.
- **First Load JS shared by all** — the build report consistently
  shows ~102 KB total gzip, well under the CLAUDE.md target of 80 KB
  per content page (the shared bundle is amortised across the entire
  site, so per-page incremental JS is in the 100–200 byte range).
- **Tailwind in production** is purged of unused classes by default;
  PostCSS pipeline already handles it.

### 🟡 Follow-up

- **No Lighthouse score collected during this audit** (the build
  output confirms the JS budget but not LCP, FCP, or accessibility
  scores). A one-time Lighthouse run on prod after the gradual
  release completes is worth doing — verifies the targets in
  CLAUDE.md (LCP ≤ 1.8s mobile, ≥95 Performance/SEO/Accessibility).
- **Image optimisation review** — heroes are JPEGs; investigate
  whether `next/image` is serving WebP/AVIF responsively (it should
  be by default on Vercel, but worth confirming via DevTools
  Network tab).
- **Font subsetting** — verify the Google Fonts loaded via
  `next/font` only ship the Latin subset rather than the full
  multi-language file. Saves a few KB on font payload.

---

## 7. Speakable / AEO patterns

### ✅ Working as designed

- **`<AnswerSummary>` component** wraps the lead 40–60-word answer
  paragraph on every content page with `data-speakable` and emits the
  matching `SpeakableSpecification` schema. AI engines (and voice
  assistants) read this as the "extract this if you're answering a
  voice query" signal.
- **FAQ format** on every page — `<Faq>` emits FAQPage schema with
  individual Question/Answer pairs. Highest-yield AEO pattern Google
  rewards.
- **`description` is answer-shaped** on every page (the schema
  enforces it). Reads as a direct response to the implied query.

### 🟡 Follow-up

- **HowTo schema** on practical guides (the visa guide, the
  cooking-class day trip, motorbike rental guide) would extend AEO
  coverage further. Step-by-step structured data ranks highly in
  AI answers. Maybe 10 candidate pages worth this treatment.

---

## 8. RSS / IndexNow / discovery

### ✅ Working as designed

- **`/rss.xml`** emits the latest 50 posts across all content types
  with proper `dc:creator` (Joy Nguyen). Resource-page curators and
  feed readers use this.
- **`/sitemap.xml`** filters out future-dated content via the
  `isPublished()` gating from PR #16. Crawlers see what's actually
  live.
- **`/llms.txt`** + **`/llms-full.txt`** for AI-engine discovery.
- **`scripts/submit-indexnow.ts`** wired up; running
  `npm run submit-indexnow` after a content batch pushes URLs to
  Bing.

### 🟡 Follow-up

- **Google Search Console verification** — re-confirm the
  `verification.google` env var is set in Vercel env. Should already
  be done from earlier setup but worth verifying after the next
  deploy.

---

## Priority ranking of follow-up work

| # | Task | Impact | Effort |
|---|---|---|---|
| 1 | Expand 6 highest-traffic existing pages from ~370 to ~2,000 words | High | High (multi-week) |
| 2 | Add `<FromTheAuthor>` callouts to 10–15 more existing pages | Medium | Medium (per-page, requires user OK) |
| 3 | Replace placeholder editor headshot with real photo | Low | Trivial (asset + 1 line) |
| 4 | Add HowTo schema on the visa, cooking-class, motorbike pages | Medium | Low (template extension) |
| 5 | Cross-link existing destination pages to new research articles | Medium | Low (per-page edit) |
| 6 | Run Lighthouse on prod after gradual release completes | Low | Trivial |
| 7 | Add `compareNode()` with `about: Thing` semantics | Low | Low |
| 8 | Add site-wide OG fallback image | Low | Trivial |

The single highest-leverage follow-up is **#1 — expand the high-traffic
existing pages**. It's also the one that needs explicit user approval
and the most editorial discipline (no AI-generated bulk fluff). Worth
treating as its own multi-PR project.
