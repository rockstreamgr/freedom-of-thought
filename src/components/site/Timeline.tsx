import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { photos } from "@/content/photos";
import {
  filterTimeline,
  TIMELINE_FILTERS,
  type TimelineEntry,
  type TimelineFilter,
} from "@/content/timeline";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface TimelineProps {
  filter: TimelineFilter;
  onFilterChange: (filter: TimelineFilter) => void;
}

export function Timeline({ filter, onFilterChange }: TimelineProps) {
  const { t } = useI18n();
  const entries = filterTimeline(filter);

  return (
    <section id="timeline" className="shell py-16 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h2 className="section-title text-navy">{t.timeline.title}</h2>
          <p className="mt-4 text-xl text-muted-foreground">{t.timeline.lede}</p>
          <div
            role="group"
            aria-label={t.timeline.filterLabel}
            className="mt-6 flex flex-wrap gap-2 lg:mt-8"
          >
            {TIMELINE_FILTERS.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === filter}
                onClick={() => onFilterChange(id)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-sm border border-input bg-card px-4 text-base font-medium transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  id === filter && "border-primary bg-primary text-primary-foreground",
                )}
              >
                {t.timeline.filters[id]}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-4 text-sm text-muted-foreground tabular-nums">
            {entries.length} {t.timeline.count}
          </p>
        </div>

        <Accordion
          type="multiple"
          defaultValue={["birth"]}
          className="border-t-2 border-primary lg:col-span-8"
        >
          {entries.map((entry) => (
            <TimelineItem key={entry.id} entry={entry} />
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const { t } = useI18n();
  const text: { title: string; place: string; text: string; alt?: string } =
    t.timeline.entries[entry.id];
  const photo = entry.photo && photos[entry.photo];

  return (
    <AccordionItem value={entry.id}>
      <AccordionTrigger className="group gap-4 py-5 hover:no-underline focus-visible:outline-2 focus-visible:outline-ring">
        <span className="grid flex-1 gap-x-6 gap-y-1 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-baseline">
          <span className="font-serif text-3xl leading-none font-semibold text-primary tabular-nums sm:text-4xl">
            {entry.year}
          </span>
          <span>
            <span className="block font-serif text-xl leading-snug font-semibold group-hover:text-primary sm:text-2xl">
              {text.title}
            </span>
            <span className="mt-1 block font-sans text-base font-normal text-muted-foreground">
              {text.place}
            </span>
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-8 sm:pl-32">
        <div className={cn("grid gap-6", photo && "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]")}>
          {photo && (
            <figure>
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={text.alt ?? ""}
                loading="lazy"
                className={cn(
                  "w-full object-cover",
                  photo.width > photo.height ? "aspect-[4/3]" : "aspect-[4/5] object-top",
                )}
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {t.common.photo}: {photo.credit}, {photo.licence}
              </figcaption>
            </figure>
          )}
          <div>
            <p className="max-w-[60ch] text-lg leading-relaxed">{text.text}</p>
            {entry.nobel && (
              <p className="mt-4 inline-block border-l-4 border-gold-strong pl-3 text-base font-semibold tabular-nums">
                {t.timeline.nobel}, {entry.nobel}
              </p>
            )}
            {entry.id === "icc" && (
              <a
                href="#icc"
                className="mt-4 inline-flex min-h-11 items-center text-base font-semibold text-primary underline underline-offset-4 hover:decoration-2"
              >
                {t.timeline.readFeature}
              </a>
            )}
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
