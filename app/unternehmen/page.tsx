import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { BookingButton, BookingNote } from "@/components/BookingButton";
import { b2b } from "@/content/site";

export const metadata: Metadata = {
  title: "Für Unternehmen",
  description:
    "Biochemische Fachpartnerin für Unternehmen und Fachpersonen aus der Gesundheitsbranche: wissenschaftliche Fachberatung, Konzeptentwicklung, Medical Writing und Schulung.",
};

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 shrink-0 text-[var(--color-sage)] ${className}`} aria-hidden>
      <path d="M4 10.5l3.5 3.5L16 6" />
    </svg>
  );
}

/** Linienzeichnungen für Medical Writing (Stift) und Fachberatung (Kompass). */
function ServiceIcon({ name, className = "h-6 w-6 text-[var(--color-sage-deep)]" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {name === "writing" ? (
        <>
          <path d="M20.5 6.5l5 5L12 25H7v-5L20.5 6.5Z" />
          <path d="M17.5 9.5l5 5" />
        </>
      ) : name === "konzept" ? (
        <>
          <rect x="6" y="6" width="8" height="8" rx="1.5" />
          <rect x="18" y="18" width="8" height="8" rx="1.5" />
          <path d="M14 10h4a2 2 0 0 1 2 2v6" />
        </>
      ) : name === "training" ? (
        <path d="M4 17h5l3-8 5 15 3-9h8" />
      ) : (
        <>
          <circle cx="16" cy="16" r="10" />
          <path d="M19.5 12.5l-2 5-5 2 2-5 5-2Z" />
        </>
      )}
    </svg>
  );
}

/** Symbole für die vier Beratungsthemen: Prävention, Labor, Konzept, Schulung. */
function TopicIcon({ index }: { index: number }) {
  const drawings = [
    <path key="praevention" d="M16 5l9 4v6c0 6-4 10-9 12-5-2-9-6-9-12V9l9-4Z" />,
    <Fragment key="labor">
      <path d="M13 5v8l-6 11a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-6-11V5" />
      <path d="M11 5h10M10 20h12" />
    </Fragment>,
    <Fragment key="konzept">
      <rect x="6" y="6" width="8" height="8" rx="1.5" />
      <rect x="18" y="18" width="8" height="8" rx="1.5" />
      <path d="M14 10h4a2 2 0 0 1 2 2v6" />
    </Fragment>,
    <Fragment key="schulung">
      <path d="M4 12l12-6 12 6-12 6-12-6Z" />
      <path d="M9 14.5V21c4 3 10 3 14 0v-6.5" />
    </Fragment>,
  ];
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-[var(--color-sage-deep)]" aria-hidden>
      {drawings[index % drawings.length]}
    </svg>
  );
}

export default function UnternehmenPage() {
  const { hero, leistungen, zusammenarbeit, kontakt } = b2b;

  return (
    <>
      {/* 1. Hero */}
      <section className="page-hero">
        {/* Blasse DNA-Doppelhelix, senkrecht über die gesamte Abschnittshöhe am rechten Rand, hinter der Karte */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-auto select-none opacity-[0.35] lg:block"
        >
          <Image
            src="/b2b-dna.png"
            alt=""
            width={1024}
            height={1536}
            className="h-full w-auto object-contain"
          />
        </div>
        <div className="container-x relative z-10">
          <Reveal>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </Reveal>
          <div className="mt-7 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
            {/* Linke Spalte: Versprechen, kurzer Text, Vertrauenspunkte, Buttons */}
            <div>
              <Reveal as="h1" delay={80} className="font-display page-hero-title !mt-0">
                {hero.headline.map((line) => (
                  <span
                    key={line.text}
                    className={`block ${line.tone === "accent" ? "text-[var(--color-sage)]" : ""}`}
                  >
                    {line.text}
                  </span>
                ))}
              </Reveal>
              <Reveal delay={140} className="font-display page-hero-sub">
                {hero.subtitle}
              </Reveal>
              <Reveal delay={200} className="page-hero-body">
                {hero.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
              <Reveal as="ul" delay={240} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {hero.proofs.map((proof) => (
                  <li key={proof} className="flex items-center gap-2.5 text-base text-[var(--color-forest)]">
                    <CheckIcon />
                    {proof}
                  </li>
                ))}
              </Reveal>
              <Reveal delay={280} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <BookingButton label={hero.ctaLabel} hideNote />
                <a href="#leistungen" className="link-underline inline-flex items-center gap-2 text-lg text-[var(--color-sage-deep)]">
                  {hero.secondaryCtaLabel} <span aria-hidden>↓</span>
                </a>
              </Reveal>
              <Reveal delay={320} className="mt-5">
                <BookingNote />
              </Reveal>
            </div>

            {/* Rechte Spalte: zwei Leistungskarten mit Symbol */}
            <div className="grid gap-5">
              {hero.tile.blocks.map((block, i) => (
                <Reveal key={block.title} delay={160 + i * 90}>
                  <div
                    className={`p-7 md:p-8 ${
                      i === 0
                        ? "rounded-[var(--radius-card)] bg-[var(--color-sage-dim)] text-[var(--color-forest)] shadow-[0_24px_50px_-30px_rgba(25,61,50,0.35)]"
                        : "card"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                          i === 0 ? "bg-[var(--color-paper)]/70" : "bg-[var(--color-sage-mist)]"
                        }`}
                      >
                        <ServiceIcon
                          name={block.icon}
                          className={`h-6 w-6 text-[var(--color-sage-deep)]`}
                        />
                      </span>
                      <div>
                        <h2 className={"font-display card-title"}>{block.title}</h2>
                        <p className={`text-base text-[var(--color-sage-deep)]`}>{block.subtitle}</p>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {block.items.map((item) => (
                        <li
                          key={item}
                          className={`flex gap-3 text-lg leading-snug text-[var(--color-slate)]`}
                        >
                          <CheckIcon className="mt-1" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Leistungen — kompaktes Bento-Raster: Medical Writing + Blog-Teaser links, Fachliche Beratung rechts */}
      <section id="leistungen" className="relative overflow-hidden bg-[var(--color-cream)] py-20 md:py-28" style={{ scrollMarginTop: "5rem" }}>
        {/* Zarter Blätterzweig, kompakt oben rechts neben der Überschrift, reicht bis zur Mitte der rechten Karte, hinter der Karte */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 z-0 hidden w-[220px] select-none opacity-95 lg:block lg:w-[250px] xl:w-[270px]"
        >
          <Image
            src="/b2b-zweig.png"
            alt=""
            width={667}
            height={1013}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="container-wide relative z-10">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-base font-medium uppercase tracking-[0.22em] text-[var(--color-sage-deep)]">
              {leistungen.eyebrow}
              <span className="h-px w-6 bg-[var(--color-sage-soft)]" aria-hidden />
            </span>
            <h2 className="font-display mt-4 max-w-[1000px] section-title">
              {leistungen.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-4 max-w-[800px] text-lg leading-snug text-[var(--color-ink)] md:text-xl">
              {leistungen.intro}
            </p>
          </Reveal>

          <div className="relative z-10 mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:grid-rows-[auto_auto]">
            {/* Medical Writing — Hauptangebot, dunkle Karte als Blickfang */}
            <Reveal className="lg:col-start-1 lg:row-start-1">
              <div className="relative h-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-sage-dim)] p-8 text-[var(--color-forest)] md:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-paper)]/70">
                  <ServiceIcon name="writing" className="h-7 w-7 text-[var(--color-sage-deep)]" />
                </span>
                <h3 className="font-display card-title mt-6 !text-[2rem]">
                  {leistungen.medicalWriting.title}
                </h3>
                <p className="mt-3 text-xl leading-snug text-[var(--color-slate)]">
                  {leistungen.medicalWriting.subtitle}
                </p>
                <p className="mt-7 text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-sage-deep)]">
                  {leistungen.medicalWriting.formatsLabel}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {leistungen.medicalWriting.formats.map((f) => (
                    <li
                      key={f}
                      className="rounded-full bg-[var(--color-paper)]/75 px-4 py-1.5 text-base text-[var(--color-forest)]"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/kontakt"
                  className="mt-8 inline-flex items-center gap-2 text-lg font-medium text-[var(--color-forest)] underline-offset-4 hover:underline"
                >
                  {leistungen.medicalWriting.ctaLabel} <span aria-hidden>→</span>
                </Link>
              </div>
            </Reveal>

            {/* Fachliche Beratung — vier Themen als kleine Kacheln mit Symbol */}
            <Reveal delay={90} className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <div className="card h-full p-8 md:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-sage-mist)]">
                  <ServiceIcon name="beratung" className="h-7 w-7 text-[var(--color-sage-deep)]" />
                </span>
                <h3 className="font-display card-title mt-6 !text-[2rem]">{leistungen.beratung.title}</h3>
                <p className="mt-3 text-xl leading-snug text-[var(--color-slate)]">{leistungen.beratung.subtitle}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {leistungen.beratung.items.map((item, i) => (
                    <li
                      key={item}
                      className="flex flex-col gap-3 rounded-[14px] bg-[var(--color-sage-mist)] p-5 text-lg leading-snug text-[var(--color-forest)]"
                    >
                      <TopicIcon index={i} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Blog-Teaser */}
            <Reveal delay={150} className="lg:col-start-1 lg:row-start-2">
              <div className="card-tint flex flex-col gap-5 p-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-sage-deep)]">
                    {leistungen.blog.eyebrow}
                  </p>
                  <p className="font-display mt-2 text-2xl leading-snug text-[var(--color-forest)]">
                    {leistungen.blog.text}
                  </p>
                </div>
                <span className="inline-flex flex-none items-center self-start rounded-full bg-[var(--color-sage-deep)] px-4 py-2 text-base text-[var(--color-paper)] lg:self-center">
                  {leistungen.blog.badge}
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal
            delay={200}
            className="relative z-10 mt-10 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]"
          >
            {leistungen.keywords.join(" · ")}
          </Reveal>
        </div>
      </section>

      {/* 3. Zusammenarbeit — Leistungstabelle mit Ablaufleiste (ersetzt vormals „Mein Ansatz" + „Zusammenarbeit", BIO-223) */}
      <section className="bg-[var(--color-paper)] py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <Eyebrow>{zusammenarbeit.eyebrow}</Eyebrow>
            <h2 className="font-display mt-5 section-title">{zusammenarbeit.title}</h2>
            <p className="text-body mt-5 max-w-4xl">{zusammenarbeit.intro}</p>
          </Reveal>

          {/* Vier Leistungen als Preiskarten — Medical Writing hervorgehoben wie oben */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {zusammenarbeit.rows.map((row, i) => {
              const featured = i === 0;
              return (
                <Reveal key={row.title} delay={i * 70} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-[var(--radius-card)] p-7 ${
                      featured
                        ? "bg-[var(--color-sage-dim)] shadow-[0_24px_50px_-30px_rgba(25,61,50,0.35)]"
                        : "border border-[var(--color-line)] bg-[var(--color-cream)]"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${
                        featured ? "bg-[var(--color-paper)]/70" : "bg-[var(--color-sage-mist)]"
                      }`}
                    >
                      <ServiceIcon name={row.icon} />
                    </span>
                    <h3 className="font-display card-title mt-5">{row.title}</h3>
                    <p className="text-body mt-3 flex-1">{row.body}</p>
                    <p
                      className={`font-display mt-6 border-t pt-5 text-[1.75rem] leading-none text-[var(--color-forest)] ${
                        featured ? "border-[var(--color-forest)]/15" : "border-[var(--color-line)]"
                      }`}
                    >
                      {row.price}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-5 text-base text-[var(--color-muted)]">{zusammenarbeit.priceNote}</p>

          {/* Ablauf in drei nummerierten Schritten */}
          <Reveal delay={200} className="mt-16">
            <h3 className="font-display card-title">{zusammenarbeit.processLabel}</h3>
            <ol className="mt-6 grid gap-5 md:grid-cols-3">
              {zusammenarbeit.process.map((step, i) => (
                <li key={step} className="relative flex items-center gap-4">
                  <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-sage-mist)] text-xl text-[var(--color-sage-deep)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg text-[var(--color-forest)]">{step}</span>
                  {i < zusammenarbeit.process.length - 1 && (
                    <span aria-hidden className="ml-auto hidden h-px flex-1 bg-[var(--color-sage-soft)] md:block" />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 5. Kontakt */}
      <section className="bg-[var(--color-cream)] py-20 md:py-28">
        <div className="container-x">
          <Reveal className="card-tint grid gap-8 px-8 py-12 md:px-14 md:py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>{kontakt.eyebrow}</Eyebrow>
              <h2 className="font-display mt-5 section-title">{kontakt.title}</h2>
              <p className="text-body mt-5">{kontakt.body}</p>
            </div>
            <div className="lg:justify-self-end">
              <BookingButton label={kontakt.ctaLabel} />
              <p className="mt-4 flex items-center gap-2.5 text-base text-[var(--color-slate)]">
                <CheckIcon />
                {kontakt.note}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
