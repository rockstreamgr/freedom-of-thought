import { ChevronLeft, ChevronRight, Download, Maximize2 } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { slideImage, slideThumb, type Deck } from "@/content/media";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface SlideViewerProps {
  deck: Deck;
  title: string;
  text: string;
  badge: string;
}

export function SlideViewer({ deck, title, text, badge }: SlideViewerProps) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const last = deck.slides.length - 1;
  const go = (next: number) => setIndex(Math.min(last, Math.max(0, next)));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") go(index - 1);
    else if (event.key === "ArrowRight") go(index + 1);
    else return;
    event.preventDefault();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8" role="group" aria-label={title} onKeyDown={onKeyDown}>
        <img
          src={slideImage(deck, index)}
          alt={deck.slides[index]}
          lang={deck.lang}
          width={1600}
          height={900}
          loading="lazy"
          className="aspect-video w-full border bg-muted"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p aria-live="polite" className="min-w-0 text-base">
            <span className="block font-semibold tabular-nums">
              {t.media.slide} {index + 1} {t.media.of} {deck.slides.length}
            </span>
            <span lang={deck.lang} className="block truncate text-muted-foreground">
              {deck.slides[index]}
            </span>
          </p>
          <div className="flex shrink-0 gap-2">
            <Button asChild variant="outline" size="icon-xl">
              <a
                href={slideImage(deck, index)}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.media.fullSize} (${t.common.newTab})`}
                title={t.media.fullSize}
              >
                <Maximize2 />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon-xl"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label={t.media.previous}
              title={t.media.previous}
            >
              <ChevronLeft />
            </Button>
            <Button
              size="icon-xl"
              onClick={() => go(index + 1)}
              disabled={index === last}
              aria-label={t.media.next}
              title={t.media.next}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-4">
        <p className="inline-block bg-secondary px-2.5 py-1 text-sm font-semibold text-secondary-foreground">
          {badge}
        </p>
        <h3 lang={deck.lang} className="mt-3 text-2xl font-semibold text-navy">
          {title}
        </h3>
        <p className="mt-3 text-muted-foreground">{text}</p>
        <Button
          asChild
          variant="outline"
          size="xl"
          className="mt-6 h-auto min-h-12 whitespace-normal"
        >
          <a href={deck.file} download={deck.downloadName}>
            <Download aria-hidden />
            {t.media.download}
          </a>
        </Button>

        <p className="mt-8 text-sm font-semibold">{t.media.allSlides}</p>
        <ol className="mt-2 flex gap-2 overflow-x-auto p-1 pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {deck.slides.map((slide, i) => (
            <li key={slide} className="w-24 shrink-0 lg:w-auto">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`${t.media.slide} ${i + 1}: ${slide}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "block w-full cursor-pointer outline-1 outline-border hover:outline-2 hover:outline-primary focus-visible:outline-3 focus-visible:outline-ring",
                  i === index && "outline-3 outline-gold-strong",
                )}
              >
                <img
                  src={slideThumb(deck, i)}
                  alt=""
                  width={288}
                  height={162}
                  loading="lazy"
                  className="aspect-video w-full"
                />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
