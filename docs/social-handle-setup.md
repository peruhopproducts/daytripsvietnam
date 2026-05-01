# Social handle setup runbook

`lib/site.ts` already declares the four brand social handles in its `sameAs` array, and they're emitted in the homepage Organization JSON-LD. **The handles are referenced but not actually claimed.** This runbook is for the one-time setup of those four accounts.

> **Why this matters for SEO/E-E-A-T:** Google's Knowledge Graph reads `Organization.sameAs` URLs to verify entity identity. If those URLs 404 or redirect to login pages with no profile, the entity-verification signal is weaker than if the URLs resolve to active, brand-consistent profiles. Real claimed handles also get linked-back-to during outreach, compounding the brand-mention signal.

## What's declared in `lib/site.ts`

```ts
const SOCIAL = [
  "https://www.facebook.com/daytripsvietnam",
  "https://www.instagram.com/daytripsvietnam",
  "https://www.linkedin.com/company/daytripsvietnam",
  "https://www.youtube.com/@daytripsvietnam",
] as const;
```

Each of these URLs needs to resolve to an active profile under our control.

## Setup steps

### 1. Verify handle availability (5 min)

Before claiming, manually check each URL. If a handle is taken by an unrelated account, we need to pick a different handle and update `lib/site.ts` *before* publishing anywhere — once the homepage references a stale URL, the entity verification fails.

| URL | Expected | If taken |
|---|---|---|
| `https://www.facebook.com/daytripsvietnam` | 404 or "page doesn't exist" | Try `daytripsvietnam.editorial` or `daytripsvn` |
| `https://www.instagram.com/daytripsvietnam` | "Sorry, this page isn't available" | Same fallbacks |
| `https://www.linkedin.com/company/daytripsvietnam` | 404 | LinkedIn rarely has handle conflicts at the company level |
| `https://www.youtube.com/@daytripsvietnam` | "404 — this page isn't available" | Try `@daytripsvn` |

If any handle is taken, update `lib/site.ts` and `app/press/page.tsx` (which references the same SOCIAL array) and submit as a single PR before proceeding.

### 2. Claim each handle (90 min, one-time)

Each platform has its own creation flow. The order matters less than completing all four:

#### Instagram (highest-priority for travel content)
1. Sign up at [instagram.com](https://www.instagram.com/) using `editorial@daytripsvietnam.com`.
2. Convert to a **Business / Creator account** (Settings → Account type and tools).
3. Set username to `daytripsvietnam`.
4. Bio: 150-char limit. Use:
   > Independent Vietnam travel guide. No affiliate links, no sponsored. Edited by Joy Nguyen 🇻🇳 → daytripsvietnam.com
5. Profile photo: the logo mark (square, 512×512) from `public/press/logo-mark.png` once that exists, otherwise a temporary placeholder.
6. Add link in bio: `https://daytripsvietnam.com/`.
7. Connect to Facebook business page (step 3 below) — required for cross-platform analytics.

#### Facebook (paired with Instagram)
1. Create a **Business Page** (not a personal profile) at [facebook.com/pages/create](https://www.facebook.com/pages/create).
2. Page name: `Day Trips Vietnam`.
3. Category: `Travel Company` or `Travel and Tourism`.
4. URL slug: `daytripsvietnam` (set after page is created via Settings → Page Info).
5. About section: same blurb as Instagram bio, plus contact email and the `daytripsvietnam.com` website link.
6. Link to Instagram via Meta Business Suite for cross-posting.

#### LinkedIn
1. Sign in to LinkedIn personally (Joy), then create a new **Company Page** at [linkedin.com/company/setup/new](https://www.linkedin.com/company/setup/new).
2. Company name: `Day Trips Vietnam`.
3. URL slug: `daytripsvietnam`.
4. Industry: `Online Audio and Video Media` or `Travel Arrangements`.
5. About: 2,000-char limit. Use the long-bio from `app/press/page.tsx`.
6. Add Joy's personal LinkedIn (the existing `https://www.linkedin.com/in/thao-nguyen-writing/`) as the page admin and as a featured employee.

#### YouTube
1. Create a YouTube **Brand Account** (separate from any personal Google account) at [youtube.com → Settings → Channels → Create new channel](https://youtube.com/).
2. Channel name: `Day Trips Vietnam`.
3. Custom URL: `@daytripsvietnam` (eligible after 100 subscribers, OR after 30 days, OR if the handle is unclaimed at signup — try claiming directly first).
4. Channel description: long-bio from `/press/`.
5. Channel art (banner) and avatar: use `public/press/logo-light.png` and `logo-mark.png` once they exist.

### 3. Verify each profile resolves (5 min)

After claiming all four, paste each `sameAs` URL into a private browser window:

```
https://www.facebook.com/daytripsvietnam       → should show the Page
https://www.instagram.com/daytripsvietnam      → should show the profile
https://www.linkedin.com/company/daytripsvietnam → should show the Company
https://www.youtube.com/@daytripsvietnam       → should show the Channel
```

If any of these still 404 or land on a login wall, fix before proceeding to step 4.

### 4. Seed each profile (30 min × 4 platforms)

**Why this matters:** journalists who receive Joy's outreach often spot-check her social profiles to verify she's a real person with real activity. Profiles with three or more recent posts read as legitimate; empty profiles read as suspicious.

Each platform needs at least **3 posts before any outreach goes out**. Suggested seed content:

| Platform | Post 1 | Post 2 | Post 3 |
|---|---|---|---|
| **Instagram** | Photo + caption: Joy's intro post (central Vietnam upbringing, motorbike trip, Day Trips Vietnam launched) | Carousel post: 3 figures from the Cost Index (backpacker / mid-range / comfort daily budgets) | Single photo from one of the existing site heroes (e.g., Ninh Binh) + caption about a research-article finding |
| **Facebook** | Cross-post the Instagram intro | Link share to `/research/vietnam-2025-international-arrivals-record/` with a 100-word framing | Link share to `/guides/vietnam-travel-cost-index-2026/` with a key figure pulled out |
| **LinkedIn** | Joy's intro, longer-form (300 words) — Vietnamese editor, post-corporate-quit pivot, why independent / affiliate-free model | Link share + 200-word framing of one research article (e.g., the Hanoi street food spending study) | Link share + framing of the Cost Index, pitched to fellow editors / writers |
| **YouTube** | Defer — YouTube doesn't reward post-frequency the way the other platforms do. Acceptable to leave empty for now if video isn't on the roadmap; delete from `sameAs` if YouTube isn't going to be a real channel. |

After seeding, the social profiles are ready to be referenced in outreach signatures.

### 5. Add `rel="me"` verification (optional but useful)

The footer currently emits social links with `rel="me noopener"` (see `components/layout/Footer.tsx`). For full IndieAuth-style mutual verification, add the homepage URL to each social profile's website / about field:

| Platform | Where to put `https://daytripsvietnam.com` |
|---|---|
| Instagram | Bio → Website link |
| Facebook | About → Contact and Basic Info → Website |
| LinkedIn | About → Website |
| YouTube | About → Links → Website |

This gives you bidirectional `rel="me"` verification, which Mastodon and a growing number of identity-aware platforms use for verified-author signalling. Cheap signal; do it once.

## After setup is complete

Update `lib/entities.ts` and `app/press/page.tsx` to add Joy's personal social handles to the AUTHORS bio's `sameAs` array if she wants any of those linked from her Person JSON-LD. (Currently it's portfolio + LinkedIn personal only; add X / Mastodon / etc. if she's active there.)

Schedule a **monthly social maintenance task** — 30 minutes, third Saturday of each month — to:
- Cross-post any new research articles or blog updates
- Reply to comments and DMs on Instagram (the platform that actually drives engagement)
- Update profile photo / bio if anything changes
- Verify all four `sameAs` URLs still resolve

## What's deliberately not in this runbook

- **Twitter/X.** Joy isn't currently active on X, and adding it just for `sameAs` coverage isn't worth the maintenance load. Add later if Joy starts posting there regularly.
- **Mastodon, Bluesky, Threads.** Same logic — add when there's actual content to post, not for SEO theater.
- **Pinterest, TikTok.** Either could be a real Vietnam-travel channel for someone, but the workload of running them properly isn't right for our 3–5 hr/week budget.
- **Paid social.** Out of scope for the independent / no-affiliate model.

## Done criteria

The setup is complete when:

- [x] All four `sameAs` URLs in `lib/site.ts` resolve to active, branded profiles
- [x] Each platform has at least 3 seed posts (or YouTube is deleted from `sameAs` if not real)
- [x] Each profile links back to `daytripsvietnam.com` for `rel="me"` mutual verification
- [x] `editorial@daytripsvietnam.com` is the registered email on each (so account recovery works the same place outreach replies go)
- [x] A calendar reminder is set for monthly maintenance

Once these check, the social layer earns its weight in outreach.
