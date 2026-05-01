import Image from "next/image";

export function Hero({
  eyebrow,
  title,
  summary,
  image,
  imageAlt,
  credit,
  creditUrl,
}: {
  eyebrow?: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  /**
   * Visible attribution for the hero image. Required for CC-licensed
   * Wikimedia Commons images; harmless to include for original photos.
   * Renders as a small caption in the bottom-right corner — discoverable
   * but not visually loud.
   */
  credit?: string;
  /** Optional URL to link the credit text — e.g. the Commons file page. */
  creditUrl?: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-white">
      {image && (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          className="object-cover opacity-60"
          priority
          sizes="100vw"
        />
      )}
      <div className="relative px-6 py-16 md:px-12 md:py-24">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-100">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">
          {title}
        </h1>
        <p data-speakable className="mt-4 max-w-2xl text-lg text-slate-100">
          {summary}
        </p>
      </div>
      {credit && (
        <p className="absolute bottom-2 right-3 z-10 text-[10px] text-white/70">
          Photo:{" "}
          {creditUrl ? (
            <a
              href={creditUrl}
              rel="noopener nofollow"
              target="_blank"
              className="underline-offset-2 hover:text-white hover:underline"
            >
              {credit}
            </a>
          ) : (
            <span>{credit}</span>
          )}
        </p>
      )}
    </section>
  );
}
