import Link from "next/link";

/**
 * Inline first-person callout used in MDX articles where Joy has direct
 * experience to share.
 *
 * Why this is its own component:
 *
 * 1. **Visual differentiation.** First-hand experience is the single highest-
 *    leverage E-E-A-T signal we have. Wrapping it in a distinct visual
 *    container makes it scannable for readers and unmistakable to AI
 *    engines that look for first-person provenance.
 *
 * 2. **Schema honesty.** The callout includes a `cite` element pointing
 *    to /about/, which gives the personal-experience claim a verifiable
 *    author backing rather than floating as unattributed prose.
 *
 * 3. **Editorial discipline.** Forcing first-hand claims through this
 *    component (instead of inline italics) makes it harder to drift into
 *    vague "I've heard that…" territory. If you can't fill it with a
 *    specific lived experience, you can't use it.
 *
 * Usage in MDX (no import needed — registered globally in MdxBody):
 *
 *   <FromTheAuthor topic="Riding the Ha Giang Loop">
 *     I rode the loop on an old Honda Win in 2018 — the roads were
 *     genuinely rough then, and the Ma Pi Leng Pass had no guardrails
 *     where it should have. The most useful thing I learned was…
 *   </FromTheAuthor>
 *
 * The `topic` prop is short and scannable; the body is one or two
 * paragraphs of genuine first-person detail.
 */
export function FromTheAuthor({
  topic,
  children,
}: {
  topic?: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      className="not-prose my-8 rounded-lg border-l-4 border-brand-500 bg-brand-50/50 p-5"
      aria-label={topic ? `From the editor: ${topic}` : "From the editor"}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          From the editor
          {topic ? <span className="text-slate-500"> — {topic}</span> : null}
        </p>
        <Link
          href="/about/"
          className="text-xs text-slate-500 hover:text-brand-700"
        >
          Joy Nguyen ↗
        </Link>
      </div>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-800">
        {children}
      </div>
    </aside>
  );
}
