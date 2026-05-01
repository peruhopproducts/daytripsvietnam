/**
 * Applies the heroCredit + heroCreditUrl frontmatter to every MDX file
 * whose heroImage matches a resolved entry in scripts/hero-credits.json.
 *
 * Reads the resolved-credits map produced by `npm run resolve-hero-credits`
 * and edits MDX frontmatter in place. Idempotent: re-running on a file
 * that already has the right credit is a no-op.
 *
 * Usage: `npm run apply-hero-credits`
 *
 * What it does NOT do:
 *
 *   - It doesn't modify body content. Only frontmatter.
 *   - It doesn't touch MDX files whose heroImage isn't in the resolved map.
 *   - It doesn't overwrite an existing heroCredit if it already has one
 *     (in case it was set manually to something more specific).
 *
 * Safety: every change is logged before write. Run `git diff` after to
 * spot-check.
 */

import { readFileSync, writeFileSync, statSync } from "node:fs";
import { join, basename } from "node:path";
import { readdirSync } from "node:fs";

const CREDITS_PATH = join(process.cwd(), "scripts", "hero-credits.json");
const CONTENT_DIR = join(process.cwd(), "content");

interface Resolved {
  sourceUrl: string;
  fileTitle: string;
  author: string;
  license: string;
  matchedBy: string;
}

const credits: Record<string, Resolved> = JSON.parse(
  readFileSync(CREDITS_PATH, "utf8"),
);

// Walk content/ recursively, collecting every .mdx path.
function walkMdx(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      out.push(...walkMdx(full));
    } else if (entry.endsWith(".mdx")) {
      out.push(full);
    }
  }
  return out;
}

interface FrontmatterEdit {
  field: string;
  value: string;
}

/**
 * Format a credit string for display. Combines author + license cleanly.
 *   "<author>, <license> via Wikimedia Commons"
 *
 * Author and license are already HTML-stripped by the resolver. We add
 * "via Wikimedia Commons" so the source platform is unambiguous in the
 * rendered caption.
 */
function formatCredit(r: Resolved): string {
  return `${r.author}, ${r.license} via Wikimedia Commons`;
}

/**
 * Surgical YAML frontmatter edit. We don't fully parse the YAML (would
 * need a dep) — we just look for the closing `---` of the frontmatter
 * block and insert / replace `heroCredit` and `heroCreditUrl` lines
 * before it.
 *
 * Returns true if the file was modified.
 */
function applyEdit(filePath: string, resolved: Resolved): boolean {
  const raw = readFileSync(filePath, "utf8");
  if (!raw.startsWith("---")) {
    console.warn(`  ! ${basename(filePath)} has no frontmatter, skipping`);
    return false;
  }

  // Find the closing ---
  const closeIdx = raw.indexOf("\n---", 3);
  if (closeIdx === -1) {
    console.warn(`  ! ${basename(filePath)} has unterminated frontmatter, skipping`);
    return false;
  }

  const frontmatter = raw.slice(0, closeIdx + 1);
  const body = raw.slice(closeIdx + 1);

  const credit = formatCredit(resolved);
  const creditUrl = resolved.sourceUrl;

  // Already set, identical? No-op.
  const hasCredit = /\nheroCredit:\s/.test(frontmatter);
  const hasCreditUrl = /\nheroCreditUrl:\s/.test(frontmatter);
  if (hasCredit && hasCreditUrl) {
    // Check if values match — if yes, skip.
    const creditLineMatch = frontmatter.match(/\nheroCredit:\s*"?([^"\n]+)"?/);
    const urlLineMatch = frontmatter.match(/\nheroCreditUrl:\s*"?([^"\n]+)"?/);
    const existingCredit = creditLineMatch?.[1]?.trim();
    const existingUrl = urlLineMatch?.[1]?.trim();
    if (existingCredit === credit && existingUrl === creditUrl) {
      return false; // already correct
    }
    // Otherwise, leave alone — don't overwrite manually-set credits.
    return false;
  }

  // Insert new lines after heroAlt (or after heroImage if no heroAlt).
  // YAML tolerates this; the order doesn't affect Zod parsing.
  const insertAfterMatch =
    frontmatter.match(/\n(heroAlt:\s*[^\n]+\n)/) ??
    frontmatter.match(/\n(heroImage:\s*[^\n]+\n)/);

  if (!insertAfterMatch) {
    console.warn(`  ! ${basename(filePath)} has no heroAlt/heroImage line, skipping`);
    return false;
  }

  const insertPoint = insertAfterMatch.index! + insertAfterMatch[0].length;
  const newFrontmatter =
    frontmatter.slice(0, insertPoint) +
    `heroCredit: "${credit}"\n` +
    `heroCreditUrl: "${creditUrl}"\n` +
    frontmatter.slice(insertPoint);

  writeFileSync(filePath, newFrontmatter + body, "utf8");
  return true;
}

function main() {
  const mdxFiles = walkMdx(CONTENT_DIR);
  console.log(`Scanning ${mdxFiles.length} MDX files…\n`);

  // Build heroImage → file map.
  const heroToFile = new Map<string, string[]>();
  for (const path of mdxFiles) {
    const raw = readFileSync(path, "utf8");
    const match = raw.match(/heroImage:\s*([^\n]+)/);
    if (!match) continue;
    let hero = match[1].trim().replace(/^["']|["']$/g, "");
    if (hero.startsWith("/images/")) {
      const filename = basename(hero);
      const arr = heroToFile.get(filename) ?? [];
      arr.push(path);
      heroToFile.set(filename, arr);
    }
  }

  let modified = 0;
  let skipped = 0;
  let unmatched = 0;

  for (const [heroFilename, resolved] of Object.entries(credits)) {
    const mdxPaths = heroToFile.get(heroFilename);
    if (!mdxPaths || mdxPaths.length === 0) {
      console.log(`[${heroFilename}] no MDX uses this image`);
      unmatched++;
      continue;
    }

    for (const path of mdxPaths) {
      const rel = path.replace(process.cwd() + "\\", "").replace(process.cwd() + "/", "");
      const changed = applyEdit(path, resolved as Resolved);
      if (changed) {
        console.log(`[${heroFilename}] ✓ updated ${rel}`);
        modified++;
      } else {
        console.log(`[${heroFilename}] · already credited or skipped: ${rel}`);
        skipped++;
      }
    }
  }

  console.log(
    `\nSummary:\n` +
      `  ${modified} MDX files updated with new heroCredit / heroCreditUrl\n` +
      `  ${skipped} MDX files already had a credit (left alone)\n` +
      `  ${unmatched} resolved-credit images aren't used by any MDX (no action)\n`,
  );
  console.log("Run `git diff` to spot-check the changes before committing.");
}

main();
