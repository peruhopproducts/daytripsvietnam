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
  title: "About Joy Nguyen & Day Trips Vietnam",
  description:
    "Joy Nguyen — central-Vietnam-born travel writer, 7-Wonders backpacker, editor of Day Trips Vietnam. Independent guides, paid in goodwill not affiliate commissions.",
  path: "/about/",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "About", url: "/about/" },
];

export default function AboutPage() {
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
        <h1 className="font-serif text-4xl font-bold">
          About Joy Nguyen & Day Trips Vietnam
        </h1>

        <p data-speakable className="mt-4 text-lg text-slate-700">
          Day Trips Vietnam is an independent travel guide written and edited
          by{" "}
          <Link href="#editor" className="text-brand-700 underline">
            {editor.name}
          </Link>{" "}
          — a Vietnamese travel writer who grew up in the central provinces,
          rode an old Honda motorbike across her own country during university,
          interned in Cambodia, and spent six months backpacking the world&rsquo;s
          Seven Wonders after walking out on a U.S. corporate job. We take no
          money from tour operators, run no affiliate links, and rank
          recommendations on editorial grounds only. The site exists to pay it
          forward.
        </p>

        <section id="editor" className="mt-12 scroll-mt-24">
          <h2 className="font-serif text-2xl font-bold">The Editor</h2>
          <div className="mt-4 flex flex-col gap-6 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:flex-row">
            <div
              aria-hidden
              className="h-24 w-24 shrink-0 rounded-full bg-gradient-to-br from-brand-200 to-brand-500 sm:h-28 sm:w-28"
            />
            <div className="prose prose-slate max-w-none text-slate-700">
              <p className="!mt-0 font-serif text-xl font-semibold text-slate-900">
                {editor.name}
              </p>
              <p className="!mt-1 text-sm uppercase tracking-wide text-slate-500">
                {editor.jobTitle}, Day Trips Vietnam
              </p>
              <p>{editor.description}</p>
              <p className="!mb-0 text-sm">
                <a
                  className="text-brand-700 underline"
                  href={editor.sameAs[0]}
                  rel="author"
                >
                  Portfolio
                </a>
                {" · "}
                <a
                  className="text-brand-700 underline"
                  href={editor.sameAs[1]}
                  rel="author"
                >
                  LinkedIn
                </a>
                {" · "}
                <a
                  className="text-brand-700 underline"
                  href={`mailto:${SITE.contactEmail}`}
                >
                  {SITE.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </section>

        <div className="prose prose-slate mt-10 max-w-none">
          <h2>How a central-Vietnam kid ended up writing this</h2>
          <p>
            I was born and raised in the central provinces of Vietnam — the
            stretch of country between Hue and Hoi An that travel writers
            usually pass through in three days and call &ldquo;authentic.&rdquo;
            For me it was just home. My parents loved travel, and even short
            family trips to Ho Chi Minh City, Da Lat, Nha Trang, and Hanoi
            were treated as serious business — proper itineraries, packed
            sandwiches, the lot. That&rsquo;s where the bug got planted.
          </p>
          <p>
            At university in Vietnam, my friends and I rode old Honda
            motorbikes the length of the country — from the Mekong Delta in
            the south to the Ha Giang Loop in the far north. With a
            scholarship and savings, I also crossed into Thailand and
            Indonesia. In my final year I interned for Viettel Post in
            Cambodia and spent three months living in Phnom Penh, working in
            an office full of Khmer colleagues, weekending across the country
            from Angkor Wat to the Koh Rong islands. That was the trip that
            taught me the difference between visiting a place and being from
            one.
          </p>
          <p>
            After graduating, my family moved to the United States. The first
            few years were hard — long shifts, English that didn&rsquo;t catch
            up to my brain, the strange American particulars of car
            ownership and tax forms. The hardship paid for itself in
            dramatic English fluency, the chance to walk through New York,
            Atlanta, and the Grand Canyon, and a stack of online writing
            certificates that turned a hobby into a portfolio.
          </p>
          <p>
            Two years into a corporate job, with a fresh promotion in hand, I
            quit. I&rsquo;d been waking up dreading the day too many times in a
            row. I bought a one-way ticket to Lima with a single goal —
            visit all seven Wonders of the World — and started backpacking.
            Peru came first; I rode Peru Hop the length of the country and
            still recommend it without an affiliate link. Then Brazil
            (Christ the Redeemer), Bolivia (the Uyuni salt flats), Italy
            (the Colosseum), Jordan (Petra), India (the Taj Mahal), China
            (the Great Wall), and a dozen more along the way. Six months,
            twenty-plus countries. The journey didn&rsquo;t answer every
            question, but it gave me back the version of myself who chose
            the Honda over the desk.
          </p>
          <p>
            I started Day Trips Vietnam to do for other travellers what
            strangers did for me on those trips: tell you the truth about a
            place before you spend money getting there. Every page on this
            site is what I wish I&rsquo;d had when I was a backpacker in my
            own country, then someone else&rsquo;s, then my own again with
            different eyes.
          </p>

          <h2>How I research</h2>
          <p>
            Every destination on this site is written or reviewed by me, and
            most of them I&rsquo;ve seen on the ground over the past decade
            — sometimes as a Vietnamese university student on a 250-cc
            motorbike, sometimes as a returning visitor with a laptop. Where
            I haven&rsquo;t been recently, I say so and lean on named
            primary sources: government tourism statistics, peer-reviewed
            studies, operator-published timetables, official park fees.
          </p>
          <p>
            Prices, durations, and rules are noted as of the publication
            date shown on each page. I revisit anything older than 12 months.
            When a fact comes from an operator or official site — a train
            timetable, a visa rule, a national-park fee — I link it. When it
            comes from personal experience, the page says so explicitly.
            Every research summary on the site cites its primary source in
            the article header; you can verify any figure I quote by
            clicking through.
          </p>

          <h2>No sponsored placements. No affiliate links. No exceptions.</h2>
          <p>
            I take no money, free tours, comped hotel stays, or affiliate
            commissions from operators in exchange for rankings, mentions,
            or reviews. Every recommendation on this site is made on
            editorial grounds only. The numbers I publish on costs are
            ranges from named sources, not single-supplier marketing pricing
            in disguise.
          </p>
          <p>
            Why this matters: most Vietnam content online is paid for —
            either directly through commissions on the &ldquo;book here&rdquo;
            buttons, or indirectly through tour operators who comp the
            trips writers describe. The result is a slow drift toward
            recommending whichever operator pays best. I started this site
            specifically to opt out of that economy. If I ever change the
            model, the change will be disclosed on every page it affects,
            with the date the change took effect.
          </p>

          <h2>Why &ldquo;pay it forward&rdquo; isn&rsquo;t marketing copy</h2>
          <p>
            On my Peru Hop trip, a stranger in Cusco walked me to the right
            bus terminal because I&rsquo;d been confidently going to the
            wrong one for ten minutes. In Petra, a Bedouin family fed me
            tea and told me which paths were safe at night. In Hoi An, every
            second taxi driver is a small kindness. None of these people
            were paid to help. None of them are listed on TripAdvisor.
          </p>
          <p>
            The site is the same idea, scaled. If a single guide saves a
            traveller from booking the wrong cruise operator or paying
            triple for a sleeper bus, the time I spent on it has earned
            itself. The full corpus &mdash;{" "}
            <Link href="/destinations/" className="text-brand-700">
              16 cities
            </Link>
            ,{" "}
            <Link href="/transport/" className="text-brand-700">
              30+ transport articles
            </Link>
            , 20+{" "}
            <Link href="/research/" className="text-brand-700">
              research summaries
            </Link>
            , 6{" "}
            <Link href="/compare/" className="text-brand-700">
              destination comparisons
            </Link>{" "}
            &mdash; is here for that reason.
          </p>

          <h2>Corrections policy</h2>
          <p>
            Found an error? Email{" "}
            <a className="text-brand-700" href={`mailto:${SITE.contactEmail}`}>
              {SITE.contactEmail}
            </a>{" "}
            with the page URL and what&rsquo;s wrong. I reply within two
            business days, publish a correction note where appropriate, and
            update the page&rsquo;s <code>updated</code> date so readers can
            tell the guide has been revised. Vietnamese tourism rules
            change &mdash; visa policies, operator licences, entrance fees
            &mdash; and I&rsquo;d rather hear from you fast than have a stale
            page mislead someone.
          </p>

          <h2>Press & partnerships</h2>
          <p>
            Journalists, editors, and fellow travel publications: see the{" "}
            <Link href="/press/" className="text-brand-700">
              press page
            </Link>{" "}
            for bio, logos, and quotable lines. I&rsquo;m available for
            interviews on Vietnam itineraries, central-Vietnam upbringing,
            independent travel after a corporate exit, the Seven Wonders
            backpacking circuit, and on Vietnam&rsquo;s evolving visa
            policies (<Link href="/research/" className="text-brand-700">
              the research hub
            </Link>{" "}
            has the data backing the talking points). Typical reply time is
            under 24 hours.
          </p>

          <h2>Want to say hello?</h2>
          <p>
            Email is the fastest way to reach me:{" "}
            <a className="text-brand-700" href={`mailto:${SITE.contactEmail}`}>
              {SITE.contactEmail}
            </a>
            . Travel questions, corrections, journalist enquiries, all
            welcome.
          </p>
        </div>
      </Container>
    </>
  );
}
