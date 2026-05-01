# Outreach tracking schema

The single source of truth for outreach activity is a Google Sheet. This file defines the column structure so anyone can spin one up in five minutes and the data stays consistent.

## Why a spreadsheet, not a database

Spreadsheets are fast to set up, fast to filter, sortable in the browser, and don't require any auth or hosting. The amount of outreach we'll do (~50–100 sends/month at the strategy doc's cadence) is well below the threshold where a CRM earns its keep. If we ever exceed 500 sends/month, revisit.

## Column structure

Each row is **one outreach action**. If you re-pitch the same target with a different template, that's a new row, not an edit.

| Column | Type | Required | Description |
|---|---|---|---|
| `id` | int (auto) | yes | Sheet row number; useful for `=INDIRECT()` cross-references |
| `target_domain` | string | yes | The site being pitched (e.g., `vietnamcoracle.com`). No `https://`, no trailing slash. |
| `target_url` | string | yes | The specific page being pitched against — e.g., the resource page or the article author's bio page |
| `target_page_title` | string | yes | Human-readable title of the target page; goes in the email subject |
| `dr_estimate` | int | optional | Domain Rating estimate (Ahrefs free / Ubersuggest free). Leave blank if unknown. |
| `topical_relevance` | enum: `high` / `medium` / `low` | yes | Editorial judgement: high = Vietnam / SEA travel; medium = adjacent (general travel, study abroad); low = tangential |
| `tactic` | enum: `resource-page` / `broken-link` / `guest-post` / `JournoRequest` / `unlinked-mention` | yes | Which template / pattern was used |
| `our_target_page` | string | yes | The page on `daytripsvietnam.com` we're pitching to be linked. E.g., `/guides/vietnam-travel-cost-index-2026/` |
| `contact_name` | string | optional | The recipient's first name if known |
| `contact_email` | string | optional | Recipient email; mark `unknown` if not found and pitch went via contact form |
| `pitched_at` | date (YYYY-MM-DD) | yes | When the email was sent / pitch submitted |
| `replied_at` | date (YYYY-MM-DD) | optional | When (if at all) they replied. Blank = no reply yet. |
| `status` | enum: `sent` / `replied` / `accepted` / `rejected` / `linked` / `ghosted` | yes | Current state. Update over time. |
| `link_url` | string | optional | If `status = linked`, the actual URL on their site that links to us |
| `anchor_text` | string | optional | The anchor text they used. Useful for monitoring brand mentions vs naked URLs |
| `notes` | string | optional | Any context — why we picked this target, what their reply said, when to follow up |

## Status values explained

| Status | Meaning | Action |
|---|---|---|
| `sent` | Email sent / form submitted; no reply yet | Wait. Follow up after 14 days for guest-post pitches; don't follow up on resource-page sends. |
| `replied` | Recipient responded but no link yet | Update with what they said in `notes`. |
| `accepted` | They've agreed to publish / add the link | Wait for the link to actually appear; check weekly. |
| `rejected` | Pitch declined | Note the reason in `notes` if given. Don't re-pitch the same target for 6+ months. |
| `linked` | Link is live on their site | Cross-reference in GSC `Links` report. **This is the success state.** |
| `ghosted` | No reply, follow-up sent and ignored | Mark as terminal after 30 days. Don't re-pitch the same target for 12+ months. |

## CSV header to paste into a fresh Google Sheet

```csv
id,target_domain,target_url,target_page_title,dr_estimate,topical_relevance,tactic,our_target_page,contact_name,contact_email,pitched_at,replied_at,status,link_url,anchor_text,notes
```

Paste this into row 1 of an empty sheet, then start filling rows from row 2. Drag the formula `=ROW()-1` down column A to auto-number IDs.

## Filters worth saving as views

In Google Sheets → Data → Filter views → Create new filter view:

- **"Active follow-up needed"** — `status = sent` AND `pitched_at < TODAY() - 14`
- **"Wins"** — `status = linked`
- **"This month"** — `pitched_at >= EOMONTH(TODAY(), -1) + 1`
- **"By tactic, ranked by reply rate"** — pivot table grouping by `tactic`, computing reply / accept / linked rates
- **"Don't re-pitch"** — `status IN (rejected, ghosted)`

## Monthly review template

End of every month, take 30 minutes to:

1. Count sends, replies, accepts, links — by tactic.
2. Compute reply rate per tactic. Anything below the floors in [the README](./README.md) gets template review the next week.
3. Identify the top 3 reply-rate-by-domain segments — invest more attention there next month.
4. Identify any pattern in `rejected` reasons — sometimes it points to a template fix.
5. Spot-check 5 random `linked` referrers with `site:<domain>` to confirm Google still indexes them. Drop any that look deindexed; flag the link as `linked-but-deindexed` in `notes`.

## Quarterly review

Every 90 days, the strategy-doc KPIs are checked:

- New referring domains gained (target: 6–9 / quarter, ≥ 50% Vietnam/SEA/travel relevant)
- Average DR of new links (target: ≥ 25)
- Organic sessions from GSC (leading indicator of link impact)
- Queries ranking in top 10 (lagging indicator; 3–6 months post-link)

If 2 of these miss target for 2 consecutive quarters, **the strategy needs revision, not just template revision**. Revisit `docs/backlink-strategy.md` Section 3 (Strategy — Three Tiers) and consider rebalancing.

## What this sheet is NOT

- Not a CRM. We don't track every email Joy ever sent. Just outreach with link intent.
- Not an analytics tool. GSC + Ahrefs / Ubersuggest free tiers handle the link-graph side. The sheet tracks effort and pipeline.
- Not a journal. Notes column is for context that would matter to next-quarter Joy, not narrative recap.
