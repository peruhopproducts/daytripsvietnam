import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbNode, buildGraph, orgNode } from "@/lib/schema";
import { getAllContent, urlFor } from "@/lib/content";
import type { ContentDoc } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Vietnamese Food, Cuisine & Coffee",
  description:
    "Vietnamese cuisine and coffee, decoded — from Hanoi street food to Lam Dong specialty arabica. Editorial guides, cited research, and the 2026 Coffee Origin Atlas.",
  path: "/food/",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Food", url: "/food/" },
];

// Hub aggregation: walk all published content, filter to anything tagged
// with `food` or `coffee`. The hub deliberately spans content types
// (guide, research, day-trip) — Vietnamese food coverage is scattered
// across the corpus and the point of this hub is to give the topic a
// single landing page rather than to slot it under one content type.
//
// Section labels are kept short and reader-facing. Sort within each
// section is by published date desc so the freshest content surfaces.
type Section = "Atlas" | "Guides" | "Research" | "Hands-on";

function sectionForDoc(d: ContentDoc): Section | null {
  const fm = d.frontmatter;
  // The Coffee Origin Atlas is the flagship — pin it to its own section.
  if (fm.type === "guide" && fm.slug === "vietnam-coffee-origin-atlas-2026") {
    return "Atlas";
  }
  if (fm.type === "guide") return "Guides";
  if (fm.type === "research") return "Research";
  if (fm.type === "day-trip" || fm.type === "thing-to-do") return "Hands-on";
  return null;
}

const SECTION_ORDER: Section[] = ["Atlas", "Guides", "Research", "Hands-on"];

const SECTION_BLURB: Record<Section, string> = {
  Atlas:
    "The flagship reference for Vietnamese coffee — five growing regions, named cooperatives, and a third-wave cafe-to-origin trace. Annual May refresh.",
  Guides:
    "Editorial deep-dives on Vietnamese drinks, regional cuisine, and coffee-tourism logistics. Each one written by Joy with lived authority — not aggregated from elsewhere.",
  Research:
    "Plain-English summaries of academic and industry research on Vietnamese food and tourism. Every figure cites a primary source.",
  "Hands-on":
    "Day-trip and cooking-class formats that translate the food culture into something you do, not just read about.",
};

export default function FoodHub() {
  const docs = getAllContent().filter((d) => {
    const tags = d.frontmatter.tags ?? [];
    return tags.includes("food") || tags.includes("coffee");
  });

  // Group by section.
  const grouped: Partial<Record<Section, ContentDoc[]>> = {};
  for (const d of docs) {
    const s = sectionForDoc(d);
    if (!s) continue;
    (grouped[s] = grouped[s] ?? []).push(d);
  }
  // Sort each section by published date desc.
  for (const s of Object.keys(grouped) as Section[]) {
    grouped[s]!.sort((a, b) =>
      b.frontmatter.published.localeCompare(a.frontmatter.published),
    );
  }

  return (
    <>
      <JsonLd data={buildGraph([orgNode(), breadcrumbNode(crumbs)])} />
      <Container size="default" className="py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="font-serif text-4xl font-bold">
          Vietnamese Food, Cuisine & Coffee
        </h1>
        <p data-speakable className="mt-3 max-w-3xl text-lg text-slate-700">
          Vietnamese cuisine and coffee, decoded — from Hanoi street-food
          spending patterns to Lam Dong's arabica heartland. The flagship is
          our annually-updated <Link href="/guides/vietnam-coffee-origin-atlas-2026/" className="text-brand-700 underline">Coffee Origin Atlas 2026</Link>.
          Around it, an expanding cluster of editorial guides, primary-source
          research, and hands-on cooking-class formats.
        </p>

        {SECTION_ORDER.map((section) => {
          const items = grouped[section];
          if (!items || items.length === 0) return null;
          return (
            <section key={section} className="mt-12">
              <h2 className="font-serif text-2xl font-bold">{section}</h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                {SECTION_BLURB[section]}
              </p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {items.map((d) => (
                  <li
                    key={d.frontmatter.slug + d.frontmatter.type}
                    className="rounded-lg border border-slate-200 p-5 transition hover:border-brand-300 hover:shadow-sm"
                  >
                    <Link href={urlFor(d.frontmatter)} className="block">
                      <h3 className="text-lg font-semibold text-slate-900">
                        {d.frontmatter.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {d.frontmatter.description}
                      </p>
                      <p className="mt-3 text-xs text-slate-500">
                        Updated{" "}
                        {new Date(
                          d.frontmatter.updated ?? d.frontmatter.published,
                        ).toLocaleDateString("en-US", {
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="mt-14 rounded-lg border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          <h2 className="font-serif text-xl font-bold text-slate-900">
            Editorial position
          </h2>
          <p className="mt-2">
            Day Trips Vietnam takes no money from restaurants, cafes, tour
            operators, or booking platforms. Every recommendation here — a
            cooperative, a cafe, a dish — is made on editorial grounds. We
            mark unverified claims as unverified, cite primary sources for
            data, and update annually. Where we have a financial interest, we
            disclose it. We don't have any.
          </p>
          <p className="mt-3">
            Questions, corrections, or republication enquiries:{" "}
            <a href="mailto:editorial@daytripsvietnam.com" className="text-brand-700 underline">
              editorial@daytripsvietnam.com
            </a>
            .
          </p>
        </section>
      </Container>
    </>
  );
}
