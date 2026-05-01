# Outreach playbook

This folder is the operational layer of the [backlink strategy](../backlink-strategy.md). The strategy doc covers **why** we do outreach and **what** assets we have to pitch; this folder covers **how** to execute the weekly cadence.

## Files in this folder

| File | Purpose |
|---|---|
| [`template-resource-page.md`](./template-resource-page.md) | Email template for "I noticed your Vietnam resources page" outreach |
| [`template-broken-link.md`](./template-broken-link.md) | Email template for broken-link outreach |
| [`template-guest-post.md`](./template-guest-post.md) | Pitch template for guest posts at Vietnam / SEA travel publications |
| [`tracking-schema.md`](./tracking-schema.md) | Google Sheet column structure for the outreach tracker |
| [`targets-2026-q2.md`](./targets-2026-q2.md) | First-batch qualified target list (Q2 2026) |

## Weekly cadence (3–5 hours)

The cadence is from `docs/backlink-strategy.md`. It assumes the asset base — `/research/`, `/compare/`, `/guides/vietnam-travel-cost-index-2026/`, `/about/`, `/press/` — is already live.

| Day | Time | Activity |
|---|---|---|
| **Monday** | 1 hr | Check [Source of Sources](https://www.sourceofsources.com/) digest + `#JournoRequest` / `#PRRequest` on X. Reply to relevant queries with one specific quote + link to the most on-topic page (usually a research summary or the cost index). |
| **Wednesday** | 1.5 hrs | Resource-page prospecting. Run 5–10 Google dorks (see `targets-2026-q2.md` footprints). Add qualified targets to the tracking sheet. Send the day's outreach batch — 5–10 personalised emails using `template-resource-page.md`. |
| **Friday** | 1 hr | Guest-post work. Either draft the current guest post or pitch 2 new publications. Use `template-guest-post.md`. |
| **Saturday** | 30 min | Broken-link sweeps on the top-20 Vietnam resource pages (see targets list). Reclaim unlinked brand mentions via Google Alerts on "daytripsvietnam" + "Joy Nguyen". Use `template-broken-link.md` where a real broken link is found. |

## Hard rules

These rules from `docs/backlink-strategy.md` and `CLAUDE.md` apply to every outreach action:

- **No paid links.** No PBN. No Fiverr. No paid guest-post packages. Each of these triggers Google's unnatural-link patterns; one penalty undoes a year of legitimate work.
- **No reciprocal link schemes.** Editorial mentions of partner sites are fine; "you link to me, I link to you" arrangements are not.
- **No misrepresentation.** Joy is the editor. We don't pretend to be a different person, a journalist on assignment, or "a reader." Cold-outreach honesty compounds; deception has tail risk.
- **No copy-paste outreach.** Every email mentions a specific page on the recipient's site (proves we read it) and offers a specific resource (not a generic link). Templates exist as scaffolding, not sends.
- **Reply-rate floor.** If a template falls below 2% reply rate over 30+ sends, revise the template before sending more. Don't grind a broken pitch.
- **Pace.** 5–10 sends per Wednesday (max ~40/month resource-page), 2 guest-post pitches per Friday (max ~8/month), 1–2 SOS/JournoRequest replies per Monday. Above this is volume-chasing and looks like spam.

## What success looks like

The KPIs in `docs/backlink-strategy.md` are quarterly. Rolling 90-day targets:

- **6–9 new referring domains** per quarter
- **≥ 50%** of new links from Vietnam / SEA / travel-editorial sources
- **Average DR ≥ 25** for new referring domains
- **No links from deindexed domains** (spot-check 5 random new referrers monthly with `site:<domain>`)

If we hit these, the asset base is doing its job and the outreach loop is tuned. If we don't, the templates and target list need iteration before the cadence does.

## When the loop stalls

Symptoms and responses:

| Symptom | Likely cause | Response |
|---|---|---|
| Reply rate < 2% on resource-page | Template feels generic; subject line filtered | Revise opening sentence to mention specific page; A/B the subject line |
| 0 SOS replies converting in 4 weeks | Replies are too long or too generic | Cut to 2 sentences + 1 link; lead with a specific data point from a research article |
| Guest posts get ghosted post-acceptance | Pitching the wrong topic for the publication | Re-read the publication's last 10 articles before pitching the next time |
| Lots of links from low-DR / off-topic | Filter is too loose | Tighten qualification: DR ≥ 20 OR topical-relevance score "high" required |

## Where to log everything

Use the Google Sheet schema in [`tracking-schema.md`](./tracking-schema.md). One row per outreach action. Don't trust memory — by month 3 you'll forget which sites you've already pitched, which is the fastest way to get blacklisted.
