# Owner Checklist — daytripsvietnam.com

> **Purpose:** the running list of things only the owner / human team can do
> (anything that requires a logged-in dashboard, a content team brief, a
> social-account creation, an external upload, or a manual GSC action).
> Everything an automation can do is already automated; what's left is here.
>
> Last refreshed by Claude on 2026-04-30. Update statuses as you go and open
> a PR per batch so the audit trail lives in git.

Status legend: `🔥 today` · `⏳ this week` · `📅 dated` · `🔁 recurring` ·
`✅ done` · `⏸️ paused` · `❌ won't do`.

---

## 🔥 Do today (2026-04-30 — 2026-05-01)

| # | Action | Owner | Effort | Why it matters |
|---|---|---|---|---|
| 1 | **Claim LinkedIn `/company/daytripsvietnam` and YouTube `/@daytripsvietnam`** — both currently return 404. Once claimed, post 1 placeholder post on each, then re-add to `lib/site.ts` `SOCIAL` array (currently trimmed to FB+IG only — see PR title). | You | 30 min | Restores 4-handle entity verification on Organization schema. Until claimed, leave them out. |
| 2 | **Submit `sitemap.xml` in Google Search Console** → Sitemaps → enter `sitemap.xml` → Submit. Re-fetch is needed because the sitemap has grown to 100+ URLs since first submission. | You | 5 min | Tells Google to re-crawl the new research, compare, transport, press, and roundup pages. |
| 3 | **GSC URL Inspection: 10 priority URLs, request indexing.** Hottest queue: <br>• `/research/vietnam-2025-international-arrivals-record/` <br>• `/research/tripadvisor-hanoi-top-destination-2025/` <br>• `/compare/hanoi-vs-ho-chi-minh-city/` <br>• `/compare/ha-long-vs-cat-ba-vs-lan-ha/` <br>• `/transport/getting-around-vietnam/` <br>• `/itineraries/10-days-vietnam/` <br>• `/destinations/hanoi/` <br>• `/destinations/ha-long-bay/` <br>• `/guides/best-time-to-visit-vietnam/` <br>• `/press/` | You | 15 min | GSC rate-limits manual indexing requests at ~10/day. Use the budget on the highest-value pages first. |
| 4 | **Decide on the 6 source sites for the cross-link program** and confirm GSC ownership on each: theonlyperuguide, howtoperu, bolivianlife, sucrelife, mancora, findlocaltrips. | You | 15 min | Month 0 prereq from `docs/network-cross-link-tracker.md`. Five are already verified per the spreadsheet; check the last two. |

---

## ⏳ This week (by 2026-05-07)

| # | Action | Owner | Effort | Why it matters |
|---|---|---|---|---|
| 5 | **Footprint audit (one-time, mandatory before any cross-link article publishes).** Walk the 27 network sites + daytripsvietnam: GA4 / GTM / AdSense / hosting block / Cloudflare account / registrar email. Document overlaps; separate any shared IDs. | You + dev team | 2–3 hrs | Without this, all 27 sites + daytripsvietnam look like one PBN to Google. The whole cross-link plan depends on the technical footprint being clean. |
| 6 | **Bundle press assets** under `public/press/` per `public/press/README.md` spec: logo @ 1x/2x SVG+PNG, founder headshot, 3 editorial photos with captions. Open a content-only PR. | You | 1–2 hrs | Journalists / resource-page editors expect downloadable media. Currently `/press/` is content-only with no actual assets. |
| 7 | **Brief 18 cross-link article slots** as a single working doc. Each brief: source site, citation target, comparison-set countries, anchor text, target word count, primary sources for the source-side data, intended primary keyword. Template: see `docs/network-cross-link-tracker.md` table. | You / content lead | 3–4 hrs | Article #1.1 cannot kick off until brief is finalised. |
| 8 | **Allocate writers** across the network's existing content teams. Need ≥ 8 distinct bylines across 18 articles, max 3 per writer. | You | 1 hr | Hard execution constraint from the cross-link plan. If you can't field 8, drop cadence to 2/month per the plan's fallback. |

---

## 📅 May 2026 — Cross-link Month 1 (target: 3 articles published)

| Date | # | Action | Source site | Citation target | Anchor type |
|---|---|---|---|---|---|
| 2026-05-08 (±2 days) | 9 | Publish article 1.1: *Is Peru Expensive in 2026? Daily Cost vs. Vietnam, Thailand, Mexico* | theonlyperuguide.com | `/guides/vietnam-travel-cost-index-2026/` | branded |
| 2026-05-09 | 10 | Post-publish: GSC URL-Inspect the new article on theonlyperuguide → Request Indexing. Run `npm run submit-indexnow` from daytripsvietnam repo. Update `docs/network-cross-link-tracker.md` row 1.1. | You | | |
| 2026-05-18 (±2 days) | 11 | Publish article 1.2: *After Bolivia: Why Backpackers Pivot to Southeast Asia in 2026* | bolivianlife.com | `/research/vietnam-2025-international-arrivals-record/` | URL |
| 2026-05-19 | 12 | Post-publish actions for 1.2 (same as #10). | You | | |
| 2026-05-28 (±2 days) | 13 | Publish article 1.3: *Cusco to Hoi An: How Two Cultural-Slow-Travel Hubs Compare* | sucrelife.com | `/research/hoi-an-community-based-tourism-sustainability/` | branded |
| 2026-05-29 | 14 | Post-publish actions for 1.3. | You | | |

**Hard rules** (recap from the cross-link plan):

- Never two articles published in the same calendar week.
- Each article body must compare ≥ 3 countries (not just Peru → Vietnam).
- One link to daytripsvietnam per article, body only, branded/URL/descriptive anchor — no exact-match commercial.
- Different writer per article when possible.

---

## 🔁 Monthly recurring — 1st of each month, May–October

| Action | Effort | Doc |
|---|---|---|
| **Anchor-cloud audit** on daytripsvietnam: GSC → Links → Top Linking Text. Branded + URL ≥ 80 % combined; no single anchor > 20 %. | 10 min | `docs/network-cross-link-tracker.md` § Monthly safety audit |
| **Source-site GSC health** for every source that published since last audit: Performance + Coverage + Manual Actions. Stable or up. Manual Actions empty. | 15 min | same |
| **Footprint check** per source: `site:<source> daytripsvietnam` returns ≤ 1 result per article. | 5 min | same |
| **Reciprocal check**: `site:daytripsvietnam.com peruhop OR boliviahop OR …` must return zero. | 2 min | same |
| **Writer-byline distribution** check: no writer at > 2 in any rolling 90-day window. | 5 min | same |
| **GSC URL Inspection**: 10 priority URLs from new content. | 15 min | this doc § 🔥 |
| **`npm run submit-indexnow`** from daytripsvietnam repo after any content drop. | 1 min | `scripts/submit-indexnow.ts` |

---

## 📅 June 2026 — Cross-link Month 2 (3 articles)

| Date | Action | Source | Citation target |
|---|---|---|---|
| 2026-06-08 (±2) | Publish 2.1 *How Much Does Two Weeks in Peru Cost?* | howtoperu.com | `/guides/vietnam-travel-cost-index-2026/` |
| 2026-06-18 (±2) | Publish 2.2 *Where in the World Does Your Travel Budget Go Furthest? 2026 Index* | findlocaltrips.com | `/guides/vietnam-travel-cost-index-2026/` |
| 2026-06-28 (±2) | Publish 2.3 *South America to Southeast Asia: Sleeper Bus and Train Realities* | howtoperu.com | `/transport/getting-around-vietnam/` |

---

## 📅 July 2026 — Cross-link Month 3 + **first mandatory checkpoint**

| Date | Action |
|---|---|
| 2026-07-08 (±2) | Publish 3.1 *Bolivia's Salt Flats vs. Vietnam's Karst Landscapes* (salardeuyuni.com) |
| 2026-07-18 (±2) | Publish 3.2 *Peru's Beach Towns vs. Vietnam's: Cost, Vibe, Experience* (mancora.com) |
| 2026-07-28 (±2) | Publish 3.3 *Solo Female Travel: South America vs. Southeast Asia* (bolivianlife.com) |
| **2026-07-31** | **Mandatory full safety audit** per `docs/network-cross-link-tracker.md`. Decision gate: continue / pause / revert to 1×/month. |

---

## 📅 August–September 2026 — Cross-link Months 4–6 (3 articles each)

Specific source/target/anchor in `docs/network-cross-link-tracker.md` rows 4.1–6.3.

- **2026-09-30** (or ±2 days): publish article 6.3.
- **2026-09-30 → 2026-10-07**: full 6-month retrospective. KPIs: ≥ 12 referring domains, anchor cloud healthy, no manual actions, source-site rankings stable. Decide on months 7–12 cadence.

---

## 🔁 Always-on guardrails (do not break)

These are continuous policies — not deliverables, but if any of them slip, stop publishing immediately and audit:

- ❌ **No public disclosure** of the network relationship anywhere on daytripsvietnam (`/about/`, `/press/`, footer, social bios, outreach pitches, podcast appearances).
- ❌ **No outbound link** from daytripsvietnam to any of the 27 network sites. Confirm monthly via `site:daytripsvietnam.com peruhop OR boliviahop …` returning zero.
- ❌ **No sitewide / footer / sidebar / partner-page links** in either direction across the network.
- ❌ **No exact-match commercial anchors** ("vietnam day trips", "ninh binh tour") on cross-link articles. Branded / URL / descriptive only.
- ❌ **No cross-linking from the 13 booking sites** (Peru Hop, Bolivia Hop, Ecuador Hop, Inka Express, etc.) — even contextually.
- ❌ **No `bookable: true`** on any MDX (CLAUDE.md hard rule — until commerce launches).
- ❌ **No invented data** in cost/research/comparison content. Cite primary sources both sides.

---

## ⏳ Backlog — when there's time / budget

| # | Action | Trigger |
|---|---|---|
| B1 | Claim LinkedIn + YouTube handles, post 3 placeholder pieces each, then re-add to `lib/site.ts` SOCIAL. | When social-presence work resumes |
| B2 | Source 3 editorial Vietnam photos + a founder headshot for `public/press/`. | When PR media kit is referenced in real outreach |
| B3 | Set up Google Alerts for `"daytripsvietnam"` and `"Joy Nguyen"` — feeds unlinked-mention reclamation. | When earned-link work picks up |
| B4 | Write an `llms-full.txt` route or expand `llms.txt` with summaries (currently lean). | When AI Overviews / Perplexity citations are a visible source of traffic |
| B5 | Move outreach tracking from `docs/outreach/` markdown to a real Google Sheet per `docs/outreach/tracking-schema.md`. | When earned-link program is actively running ≥ 2 outreach/week |
| B6 | Vietnamese-language version (`/vi/...`). | When English tier ranks consistently in top 10 |
| B7 | Booking integration (Stripe + commerce). | Phase 2 of site roadmap, gated by traffic |
| B8 | Headless CMS migration (Sanity / Payload). | When ≥ 3 non-engineer editors are committing weekly |

---

## How this gets updated

- **Add new actions** as they emerge — in the appropriate dated section.
- **Mark `✅ done`** with the date completed and a short note. Don't delete; the audit trail matters.
- **Open a small PR** when you cross off a batch — git history serves as the action log.
- Claude will refresh this file in major review sessions; you can ask "rebuild the owner checklist" any time and it will be regenerated against the current state of the repo + open PRs.
