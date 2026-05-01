# Press asset bundle

This directory hosts the publicly-accessible press assets — the files journalists, fellow publications, and guest-post hosts download to use in their pieces. The files in this directory are served at `https://daytripsvietnam.com/press/<filename>` (subject to Next.js public-asset routing).

## Files needed

The `/press/` page (`app/press/page.tsx`) advertises that "high-resolution logos, headshot, and editorial photography" are available on request. The plan is to make them downloadable directly here.

| Filename | Purpose | Status |
|---|---|---|
| `logo-light.png` | Full-colour logo on light background, 1200×300 px (4:1 ratio) | ⏳ Source from existing `/logo.png`, export at 2x |
| `logo-dark.png` | Full-colour logo on dark background, 1200×300 px | ⏳ Same source, dark-bg variant |
| `logo-mark.png` | Square mark only (no wordmark), 512×512 px | ⏳ Crop from logo |
| `logo-svg.svg` | Vector logo for press use | ⏳ Export from design source |
| `headshot-joy.jpg` | Joy Nguyen press headshot, 1200×1200 px square | ⏳ Joy to provide |
| `headshot-joy-2x.jpg` | Same headshot at 2400×2400 px for high-res print | ⏳ Joy to provide |
| `editorial-1.jpg` | Editorial photo: central Vietnam landscape (Joy's home region) | ⏳ Joy to provide or pick from existing site heroes |
| `editorial-2.jpg` | Editorial photo: northern Vietnam (Ha Giang / Sapa region) | ⏳ Same |
| `editorial-3.jpg` | Editorial photo: southern Vietnam (Mekong / Phu Quoc) | ⏳ Same |
| `bio-joy-short.txt` | 80-word press bio (matches `/press/` short bio) | ⏳ Auto-generate from `/press/` content |
| `bio-joy-long.txt` | 220-word press bio (matches `/press/` long bio) | ⏳ Same |
| `media-kit.pdf` | One-page PDF combining bio + brand basics + contact | ⏳ Generate after the above are in place |

## File-naming and dimension conventions

- **Logos:** PNG with transparent background. Export at 2x intended display size for retina. Include both light and dark variants.
- **Headshot:** JPG, sRGB colour space, 80% quality. 1:1 aspect ratio. Editor's choice on framing — head-and-shoulders or environmental portrait both work; just pick one and keep it consistent across digital and print uses.
- **Editorial photos:** JPG, sRGB. 16:9 or 3:2 aspect ratio. **Must be photos Joy owns the rights to**, not Wikimedia or other licensed sources. Include EXIF metadata where possible.
- **Bios:** plain text (.txt) so editors can copy without formatting friction. Match the live `/press/` page word-for-word; update both together.

## License + usage rights

The `/press/` page should explicitly state the usage terms once the assets land. Recommended language:

> Press assets in this kit may be used in editorial coverage of Day
> Trips Vietnam, Joy Nguyen, or stories citing our research. Crop and
> resize freely; do not modify the logo's colour or aspect ratio.
> Photo credit: Day Trips Vietnam (or photographer name where listed).

## How to update the kit

1. Replace the file in `public/press/` with the new version (same filename).
2. Update the row in this README to mark status complete.
3. If a bio changes, update both the .txt file here and the matching section of `app/press/page.tsx` in the same commit so they don't drift.
4. Run `npm run build` to verify the new asset is served (filenames are case-sensitive).

## What's NOT in this directory

- Working files (.psd, .sketch, .figma) — keep in design source repos, not public.
- Drafts of bios that aren't live on the site yet — keep in private notes.
- Photographs Joy doesn't own the rights to — even if they're great, the legal exposure isn't worth it.
- Any file > 5 MB — Vercel will serve it but the page bandwidth cost compounds.

## Outreach workflow this enables

Once the kit is in place, the `/press/` page can advertise direct download instead of "available on request." This:

- Cuts the friction in journalist outreach (no email round-trip)
- Makes the site look more institutional / credible
- Lets the kit be referenced from outreach emails as a single short URL
- Means guest-post acceptances at Vietnam Coracle / Travelfish / Matador get the assets they need without waiting for a follow-up email from Joy

The outreach templates in [`docs/outreach/`](../../docs/outreach/) reference `/press/` as a credibility link in every signature. Filling out this kit makes that link earn its weight.
