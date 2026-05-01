/**
 * Resolves Wikimedia Commons attribution for hero images that were
 * downloaded by the original download_*_heroes.ps1 scripts but didn't
 * preserve the source URL.
 *
 * Why two approaches:
 *
 *   Pass 1 (SHA-1 lookup): for the rare images downloaded as originals,
 *   the local file's SHA-1 matches the Commons original directly.
 *   Catches ~5 of 71.
 *
 *   Pass 2 (query re-run + thumbnail hash compare): for the bulk of
 *   images downloaded as 1200px thumbnails, we re-run the same Commons
 *   search query the original script used, get the top candidate, fetch
 *   its 1200px thumbnail, and SHA-1-compare to our local file. If they
 *   match exactly, we have deterministic provenance. If not, we omit
 *   the credit rather than invent one.
 *
 * This avoids the CLAUDE.md "don't invent facts" trap — every credit
 * we publish is verified by byte-equality with the live Commons
 * thumbnail, not assumed from a search match.
 *
 * Usage: `npm run resolve-hero-credits`
 *
 * Output: scripts/hero-credits.json (map of filename → resolution)
 *
 * Re-runnable. Takes ~3-4 minutes wall-clock at the rate limit.
 */

import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const IMAGES_DIR = join(process.cwd(), "public", "images");
const OUTPUT_PATH = join(process.cwd(), "scripts", "hero-credits.json");
const USER_AGENT =
  "DayTripsVietnam-CreditResolver/1.0 (https://daytripsvietnam.com; editorial@daytripsvietnam.com)";
const RATE_LIMIT_MS = 1500;

// Query map mirrors the two download scripts. Keys are local filenames,
// values are the Commons search query that produced them. Pulled directly
// from scripts/download_transport_heroes.ps1 + scripts/download_missing_heroes.ps1.
const QUERIES: Record<string, string> = {
  // From download_transport_heroes.ps1 (24 images)
  "vietnam-transport-hero.jpg": "Traffic Hanoi Vietnam",
  "vietnam-flights-hero.jpg": "Noi Bai International Airport",
  "vietnam-trains-hero.jpg": "Reunification Express train Vietnam",
  "sleeper-bus-hero.jpg": "Vietnam sleeper bus",
  "grab-vietnam-hero.jpg": "Grab motorbike Vietnam",
  "motorbike-rental-hero.jpg": "Motorbike Ha Giang loop Vietnam",
  "vietnam-airlines-hero.jpg": "Vietnam Airlines Boeing 787",
  "vietjet-hero.jpg": "VietJet Air Airbus A321",
  "bamboo-airways-hero.jpg": "Bamboo Airways Airbus",
  "vietnam-railways-hero.jpg": "Hanoi railway station",
  "futa-bus-hero.jpg": "Phuong Trang FUTA bus",
  "sinh-tourist-hero.jpg": "Sinh Tourist office Ho Chi Minh City",
  "route-hanoi-hcmc-hero.jpg": "Ho Chi Minh City skyline night",
  "route-hanoi-da-nang-hero.jpg": "Da Nang Dragon Bridge",
  "route-hanoi-hoi-an-hero.jpg": "Hoi An lanterns ancient town",
  "route-hanoi-hue-hero.jpg": "Hue Imperial City Ngo Mon",
  "route-hanoi-sapa-hero.jpg": "Sapa rice terraces",
  "route-hanoi-ha-long-hero.jpg": "Ha Long Bay karst",
  "route-hanoi-ninh-binh-hero.jpg": "Tam Coc Ninh Binh",
  "route-da-nang-hue-hero.jpg": "Hai Van Pass Vietnam",
  "route-da-nang-hoi-an-hero.jpg": "Hoi An Japanese covered bridge",
  "route-hoi-an-hue-hero.jpg": "Lang Co Bay Vietnam",
  "route-hcmc-da-nang-hero.jpg": "My Khe Beach Da Nang",
  "route-hcmc-phu-quoc-hero.jpg": "Phu Quoc island beach",

  // From download_missing_heroes.ps1 (21 images)
  "perfume-pagoda-hero.jpg": "Perfume Pagoda Huong",
  "mai-chau-hero.jpg": "Mai Chau valley Vietnam",
  "bat-trang-hero.jpg": "Bat Trang pottery village",
  "duong-lam-hero.jpg": "Duong Lam ancient village",
  "mua-cave-hero.jpg": "Mua cave viewpoint Tam Coc",
  "hoa-lu-bai-dinh-hero.jpg": "Bai Dinh pagoda Ninh Binh",
  "lan-ha-bay-hero.jpg": "Lan Ha Bay",
  "lan-ha-kayak-hero.jpg": "kayak Ha Long Bay",
  "fansipan-hero.jpg": "Fansipan summit",
  "bac-ha-market-hero.jpg": "Bac Ha Sunday market",
  "cham-islands-hero.jpg": "Cu Lao Cham Vietnam",
  "cooking-class-hero.jpg": "pho Vietnamese soup",
  "marble-mountains-hero.jpg": "Marble Mountains Da Nang",
  "son-tra-hero.jpg": "Son Tra peninsula Lady Buddha",
  "royal-tombs-hero.jpg": "Tu Duc tomb Hue",
  "dmz-hero.jpg": "Vinh Moc tunnels",
  "mekong-day-hero.jpg": "Cai Rang floating market",
  "can-gio-hero.jpg": "Can Gio mangrove",
  "paradise-cave-hero.jpg": "Paradise cave Phong Nha",
  "dalat-canyoning-hero.jpg": "Datanla waterfall Da Lat",
  "nha-trang-islands-hero.jpg": "Nha Trang bay islands",
};

interface Resolved {
  sourceUrl: string;
  fileTitle: string;
  author: string;
  license: string;
  matchedBy: "sha1-original" | "sha1-thumbnail";
}

interface ImageInfoResult {
  thumburl?: string;
  url?: string;
  user?: string;
  sha1?: string;
  extmetadata?: {
    Artist?: { value?: string };
    Credit?: { value?: string };
    LicenseShortName?: { value?: string };
  };
}

interface CommonsApiResponse {
  query?: {
    pages?: Record<
      string,
      {
        title?: string;
        imageinfo?: ImageInfoResult[];
      }
    >;
    allimages?: {
      title?: string;
      url?: string;
      user?: string;
      extmetadata?: ImageInfoResult["extmetadata"];
    }[];
  };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const stripHtml = (s: string): string =>
  s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

const sha1OfBuffer = (buf: Uint8Array): string =>
  createHash("sha1").update(buf).digest("hex");

const sha1OfFile = (path: string): string => sha1OfBuffer(readFileSync(path));

const fileTitleToCommonsUrl = (fileTitle: string): string =>
  `https://commons.wikimedia.org/wiki/${encodeURIComponent(fileTitle.replace(/ /g, "_"))}`;

const extractCredit = (info: ImageInfoResult): { author: string; license: string } => {
  const meta = info.extmetadata ?? {};
  const author =
    stripHtml(meta.Artist?.value ?? "") ||
    stripHtml(meta.Credit?.value ?? "") ||
    info.user ||
    "Wikimedia Commons";
  const license = stripHtml(meta.LicenseShortName?.value ?? "") || "see source";
  return { author, license };
};

async function fetchJson<T = unknown>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function fetchBytes(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) return null;
    return new Uint8Array(await res.arrayBuffer());
  } catch {
    return null;
  }
}

// Pass 1: SHA-1 lookup — works for files downloaded as originals.
async function resolveBySha1(localSha1: string): Promise<Resolved | null> {
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&format=json` +
    `&list=allimages&aisha1=${localSha1}&aiprop=url|user|extmetadata`;
  const data = await fetchJson<CommonsApiResponse>(url);
  const hit = data?.query?.allimages?.[0];
  if (!hit?.title) return null;
  const { author, license } = extractCredit(hit as ImageInfoResult);
  return {
    sourceUrl: fileTitleToCommonsUrl(hit.title),
    fileTitle: hit.title,
    author,
    license,
    matchedBy: "sha1-original",
  };
}

// Pass 2: re-run the original search query, fetch the candidate's 1200px
// thumbnail, SHA-1-compare to our local file. If they match byte-exactly,
// we have deterministic provenance.
async function resolveByQuery(
  query: string,
  localSha1: string,
): Promise<Resolved | null> {
  // Get top 5 candidates with their 1200px thumb URLs.
  const searchUrl =
    `https://commons.wikimedia.org/w/api.php?action=query&format=json` +
    `&generator=search&gsrnamespace=6&gsrlimit=5` +
    `&gsrsearch=${encodeURIComponent(query)}` +
    `&prop=imageinfo&iiprop=url|user|sha1|extmetadata&iiurlwidth=1200`;
  const data = await fetchJson<CommonsApiResponse>(searchUrl);
  const pages = data?.query?.pages;
  if (!pages) return null;

  for (const page of Object.values(pages)) {
    const info = page.imageinfo?.[0];
    if (!info?.thumburl || !page.title) continue;
    if (page.title.match(/\.(svg|pdf|ogg|webm|tif|tiff|gif)$/i)) continue;

    await sleep(RATE_LIMIT_MS);
    const bytes = await fetchBytes(info.thumburl);
    if (!bytes) continue;

    const candidateSha1 = sha1OfBuffer(bytes);
    if (candidateSha1 === localSha1) {
      const { author, license } = extractCredit(info);
      return {
        sourceUrl: fileTitleToCommonsUrl(page.title),
        fileTitle: page.title,
        author,
        license,
        matchedBy: "sha1-thumbnail",
      };
    }
  }
  return null;
}

async function main() {
  const filesOnDisk = readdirSync(IMAGES_DIR)
    .filter((f) => f.endsWith(".jpg"))
    .sort();

  const queriedFiles = new Set(Object.keys(QUERIES));
  const targetFiles = filesOnDisk.filter((f) => queriedFiles.has(f));
  const nonWikimedia = filesOnDisk.filter((f) => !queriedFiles.has(f));

  console.log(
    `Found ${filesOnDisk.length} JPG hero images on disk.\n` +
      `  ${targetFiles.length} expected to be Wikimedia-sourced.\n` +
      `  ${nonWikimedia.length} not in download scripts (treating as originals).\n`,
  );

  const out: Record<string, Resolved> = {};
  const unresolved: string[] = [];

  for (const file of targetFiles) {
    const path = join(IMAGES_DIR, file);
    const localSha1 = sha1OfFile(path);
    const query = QUERIES[file];

    process.stdout.write(`[${file}] `);

    // Pass 1: SHA-1 lookup
    let resolved = await resolveBySha1(localSha1);
    await sleep(RATE_LIMIT_MS);

    if (!resolved) {
      // Pass 2: query re-run + thumbnail compare
      resolved = await resolveByQuery(query, localSha1);
    }

    if (resolved) {
      out[file] = resolved;
      console.log(`✓ [${resolved.matchedBy}] ${resolved.fileTitle}`);
    } else {
      unresolved.push(file);
      console.log("× could not verify");
    }
  }

  writeFileSync(OUTPUT_PATH, JSON.stringify(out, null, 2) + "\n", "utf8");

  console.log(
    `\n✓ Resolved ${Object.keys(out).length} of ${targetFiles.length} expected-Wikimedia images.`,
  );
  if (unresolved.length > 0) {
    console.log(`  ${unresolved.length} unverified (omitted from credits — manual review needed):`);
    for (const f of unresolved) console.log(`    - ${f}`);
  }
  console.log(
    `  ${nonWikimedia.length} images not in download scripts (treated as originals — no credit).`,
  );
  console.log(`\nOutput written to: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error("\n✗ Failed:", err);
  process.exit(1);
});
