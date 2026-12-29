import { photos } from "@/content/photos";
import { BRIEFING_URL } from "@/content/sources";
import { useI18n } from "@/i18n";

const FACTS = ["statute", "start", "states", "judges"] as const;
const SECTIONS = ["mandate", "accountability", "pressure", "spotlight"] as const;

export function IccFeature() {
  const { t } = useI18n();
  const { akane, icc } = photos;

  return (
    <section id="icc" className="bg-navy text-navy-foreground">
      <div className="shell py-16 lg:py-28">
        <p className="inline-block bg-gold px-3 py-1 font-semibold text-gold-foreground tabular-nums">
          {t.icc.label}
        </p>
        <h2 className="mt-5 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {t.icc.title}
        </h2>
        <p className="mt-6 max-w-[60ch] text-xl text-navy-muted">{t.icc.lede}</p>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-navy-border py-8 lg:grid-cols-4">
          {FACTS.map((id) => (
            <div key={id} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 max-w-[26ch] text-base leading-snug text-navy-muted">
                {t.icc.facts[id].text}
              </dt>
              <dd className="font-serif text-4xl font-semibold text-gold tabular-nums lg:text-5xl">
                {t.icc.facts[id].figure}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-5 lg:pr-8">
            <img
              src={akane.src}
              width={akane.width}
              height={akane.height}
              alt={t.icc.portraitAlt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="mt-3 text-sm text-navy-muted">
              {t.icc.portraitCaption} {t.common.photo}: {akane.credit}, {akane.licence}.
            </figcaption>
          </figure>
          <div className="space-y-10 lg:col-span-7">
            {SECTIONS.map((id) => (
              <div key={id}>
                <h3 className="text-2xl font-semibold">{t.icc.sections[id].title}</h3>
                <p className="mt-2 max-w-[65ch] text-lg leading-relaxed text-navy-muted">
                  {t.icc.sections[id].text}
                </p>
              </div>
            ))}
            <a
              href={BRIEFING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4 hover:decoration-2"
            >
              {t.icc.source}
              <span className="sr-only"> ({t.common.newTab})</span>
            </a>
          </div>
        </div>

        <figure className="mt-16 lg:mt-24">
          <blockquote className="max-w-5xl font-serif text-2xl leading-snug sm:text-3xl lg:text-4xl">
            <p>{t.icc.quote}</p>
          </blockquote>
          <figcaption className="mt-6 max-w-[70ch] text-base text-navy-muted">
            {t.icc.quoteBy}. {t.icc.quoteNote}
          </figcaption>
        </figure>
        <p className="mt-6 max-w-[70ch] border-l-4 border-gold pl-4 text-lg">{t.icc.fund}</p>

        <figure className="mt-16">
          <img
            src={icc.src}
            width={icc.width}
            height={icc.height}
            alt={t.icc.buildingAlt}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
          />
          <figcaption className="mt-3 text-sm text-navy-muted">
            {t.icc.buildingCaption} {t.common.photo}: {icc.credit}, {icc.licence}.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
