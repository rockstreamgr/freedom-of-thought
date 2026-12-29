import { photos } from "@/content/photos";
import { useI18n } from "@/i18n";

const STEPS = ["nominate", "shortlist", "decide", "ceremony"] as const;

export function Prize() {
  const { t } = useI18n();
  const photo = photos.hemicycle;

  return (
    <section id="prize" className="shell py-16 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="section-title text-navy">{t.prize.title}</h2>
          <p className="mt-6 text-xl leading-relaxed">{t.prize.lede}</p>
          <p className="mt-4 max-w-[62ch] text-muted-foreground">{t.prize.body}</p>
        </div>
        <figure className="lg:col-span-6 lg:pl-8">
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={t.prize.photoAlt}
            loading="lazy"
            className="w-full"
          />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            {t.prize.photoCaption} {t.common.photo}: {photo.credit}, {photo.licence}.
          </figcaption>
        </figure>
      </div>

      <h3 className="mt-16 text-2xl font-semibold text-navy lg:mt-24 lg:text-3xl">
        {t.prize.processTitle}
      </h3>
      <ol className="mt-6 grid border-t-2 border-primary sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((id) => {
          const step = t.prize.steps[id];
          return (
            <li
              key={id}
              className="border-b py-6 sm:pr-8 lg:border-b-0 lg:not-first:border-l lg:not-first:pl-6"
            >
              <p className="font-serif text-4xl font-semibold text-primary tabular-nums lg:text-[2.5rem]">
                {step.figure}
              </p>
              <h4 className="mt-3 text-lg font-semibold">{step.title}</h4>
              <p className="mt-1 text-base text-muted-foreground">{step.text}</p>
            </li>
          );
        })}
      </ol>

      <div className="mt-12 grid gap-4 border bg-card p-6 sm:p-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <h3 className="text-2xl font-semibold text-navy lg:col-span-4">{t.prize.epasTitle}</h3>
        <p className="max-w-[68ch] lg:col-span-8">{t.prize.epasBody}</p>
      </div>
    </section>
  );
}
