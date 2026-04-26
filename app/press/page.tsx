import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbNode,
  buildGraph,
  orgNode,
  personNode,
} from "@/lib/schema";
import { SITE } from "@/lib/site";
import { AUTHORS } from "@/lib/entities";

export const metadata = buildMetadata({
  title: "Press & Media Kit",
  description:
    "Press kit for Day Trips Vietnam: editor bio, logos, brand assets, and a direct line to Joy Nguyen for journalist enquiries.",
  path: "/press/",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Press", url: "/press/" },
];

const TALKING_POINTS = [
  {
    title: "Vietnamese editor, not a passport-stamp tourist",
    body: "Joy was born and raised in central Vietnam, rode motorbikes the length of her own country during university, and interned in Cambodia. Most Vietnam content online is written by visitors; this isn't.",
  },
  {
    title: "Independent, operator-free, no affiliate links",
    body: "No paid placements, no comped tours, no booking-site commissions. The site is structurally outside the affiliate economy that funds most Vietnam content online.",
  },
  {
    title: "Ground-truth + cited research",
    body: "Prices, travel times, and rules verified against operators and official sources, revisited within 12 months. 20+ research summaries cite primary peer-reviewed studies and government data.",
  },
];

const QUOTABLE = [
  {
    topic: "Why Vietnamese-written guides are different",
    quote:
      "Most travel content about Vietnam is written by visitors who've been here for two weeks. The internal maps a person carries from growing up in a country are entirely different — what's actually scenic versus what's photogenic, which weather warnings to take seriously, which 'authentic' restaurant the locals also actually eat at.",
  },
  {
    topic: "Independent travel after a corporate exit",
    quote:
      "I quit a U.S. corporate job right after a promotion and bought a one-way ticket to Lima. Six months and twenty countries later I had every Wonder of the World ticked off and a clearer sense of what I wanted to do with the next decade. Most travel writers won't tell you the trip was hard. It was. It was also the right call.",
  },
  {
    topic: "Sleeper buses vs trains in Vietnam",
    quote:
      "The Reunification Express is slower and more expensive than a sleeper bus, but it's the one overnight journey first-time visitors almost always prefer. Comfort compounds over a two-week itinerary — you arrive somewhere new functional, not wrecked.",
  },
  {
    topic: "Over-touristed vs under-visited",
    quote:
      "Hoi An and Ha Long Bay earn their reputation, but Ninh Binh, Ha Giang, and Phong Nha deliver similar landscapes without the tour-bus queue — often for half the cost. The Ha Giang Loop in particular is now what Sapa was fifteen years ago: spectacular, comparatively quiet, and roughly four years away from being too popular.",
  },
  {
    topic: "Pay-it-forward as an editorial model",
    quote:
      "Travel guides without affiliate links are rare for a reason — the model doesn't pay. Mine is paid in goodwill. People helped me when I was lost in Cusco, in Petra, in Hoi An. The site is the same kindness, scaled.",
  },
  {
    topic: "Vietnam's 21M-arrival 2025 record",
    quote:
      "Vietnam crossed 20 million international visitors for the first time in its history in 2025 — driven by Chinese demand recovery, the 45-day visa exemption for European visitors, and the 90-day e-visa now open to every passport. The infrastructure has expanded to absorb most of it. The pressure is concentrated, not nationwide.",
  },
];

export default function PressPage() {
  const editor = AUTHORS["joy-nguyen"];
  return (
    <>
      <JsonLd
        data={buildGraph([
          orgNode(),
          breadcrumbNode(crumbs),
          personNode(editor.slug),
        ])}
      />
      <Container size="prose" className="py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="font-serif text-4xl font-bold">Press & Media Kit</h1>

        <p
          data-speakable
          className="mt-4 text-lg text-slate-700"
        >
          Day Trips Vietnam is an independent Vietnam travel guide covering
          day trips, itineraries, and transport routes. Editor {editor.name} is
          available for interviews, expert commentary, and contributed pieces on
          independent travel in Vietnam and Southeast Asia. Typical response
          time to press enquiries is under 24 hours.
        </p>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">Contact</h2>
          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm">
            <p>
              <span className="font-semibold">Press enquiries:</span>{" "}
              <a
                className="text-brand-700"
                href={`mailto:${SITE.contactEmail}?subject=Press%20enquiry`}
              >
                {SITE.contactEmail}
              </a>
            </p>
            <p className="mt-1">
              <span className="font-semibold">Editor:</span> {editor.name} —{" "}
              <a className="text-brand-700" href={editor.sameAs[0]}>
                portfolio
              </a>
              {" · "}
              <a className="text-brand-700" href={editor.sameAs[1]}>
                LinkedIn
              </a>
            </p>
            <p className="mt-1 text-slate-600">
              High-resolution logos, headshot, and editorial photography
              available on request — email subject line{" "}
              <code>Press: asset request</code>.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">About the publication</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {TALKING_POINTS.map((p) => (
              <div
                key={p.title}
                className="rounded-lg border border-slate-200 p-4"
              >
                <dt className="font-semibold text-slate-900">{p.title}</dt>
                <dd className="mt-1 text-sm text-slate-600">{p.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">Quotable</h2>
          <p className="mt-2 text-sm text-slate-600">
            Ready-to-quote lines from the editor on recurring story angles.
            Attribution: &ldquo;{editor.name}, editor of Day Trips Vietnam&rdquo;.
          </p>
          <ul className="mt-4 space-y-5">
            {QUOTABLE.map((q) => (
              <li
                key={q.topic}
                className="border-l-4 border-brand-500 pl-4 text-slate-700"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {q.topic}
                </p>
                <blockquote className="mt-1 italic">&ldquo;{q.quote}&rdquo;</blockquote>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">Editor bio (short)</h2>
          <p className="mt-3 text-slate-700">
            <strong>{editor.name}</strong> is a Vietnamese travel writer born
            and raised in the country&rsquo;s central provinces. During
            university in Vietnam she rode an old Honda motorbike from the
            Mekong Delta to Ha Giang; during her final year she interned for
            Viettel Post in Cambodia. After her family moved to the U.S., she
            spent two years in a corporate role, resigned post-promotion, and
            backpacked to all seven Wonders of the World over six months
            (twenty-plus countries, starting with a Peru Hop trip the length
            of Peru). She edits Day Trips Vietnam — an affiliate-free,
            sponsor-free Vietnam travel guide — translating insider
            knowledge, operator rules, and peer-reviewed tourism research
            into practical advice for independent travellers. Her work also
            appears at{" "}
            <a className="text-brand-700" href={editor.sameAs[0]}>
              joynguyenwrites.com
            </a>
            .
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">Editor bio (long)</h2>
          <p className="mt-3 text-slate-700">
            Joy Nguyen grew up in central Vietnam, the stretch of country
            between Hue and Hoi An, in a family that treated short domestic
            trips to Ho Chi Minh City, Da Lat, and Nha Trang as serious
            business. At university in Vietnam she rode an old Honda the
            length of her own country &mdash; from the Mekong Delta&rsquo;s
            floating markets to the Ha Giang Loop&rsquo;s mountain passes
            &mdash; and saved scholarship money for trips to Thailand and
            Indonesia. In her final year she interned for Viettel Post in
            Phnom Penh, weekending through Cambodia from Angkor Wat to the
            Koh Rong islands.
          </p>
          <p className="mt-3 text-slate-700">
            After graduating, her family moved to the United States. The
            first years were hard, but they paid for themselves in fluent
            English, a serious writing practice (online certificates,
            competitions, a portfolio), and the chance to walk through New
            York, Atlanta, and the Grand Canyon. Two years into a U.S.
            corporate role, with a fresh promotion in hand, she resigned
            and bought a one-way ticket to Lima with the goal of visiting
            all seven Wonders of the World. She backpacked for six months
            through twenty-plus countries &mdash; Peru, Brazil, Bolivia,
            Italy, Jordan, India, China &mdash; sharpening the
            backpacker&rsquo;s skills (street bargaining, finding the
            actually-good budget restaurant, avoiding the tourist scam she
            later writes about) along the way.
          </p>
          <p className="mt-3 text-slate-700">
            She started Day Trips Vietnam to do for other travellers what
            strangers had done for her on those trips: tell the truth about
            a place before someone spends money getting there. The site
            takes no operator money, no affiliate commissions, no paid
            placements. The editorial model is &ldquo;pay it forward.&rdquo;
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">Brand basics</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-900">Name</dt>
              <dd className="text-slate-700">{SITE.name}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">URL</dt>
              <dd>
                <a className="text-brand-700" href={SITE.url}>
                  {SITE.url.replace(/^https?:\/\//, "")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Launched</dt>
              <dd className="text-slate-700">2026</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Coverage</dt>
              <dd className="text-slate-700">Vietnam — nationwide</dd>
            </div>
          </dl>
        </section>

        <p className="mt-10 text-sm text-slate-500">
          Looking for something that isn&rsquo;t here? Email{" "}
          <a className="text-brand-700" href={`mailto:${SITE.contactEmail}`}>
            {SITE.contactEmail}
          </a>{" "}
          — or start with the{" "}
          <Link href="/about/" className="text-brand-700">
            about page
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
