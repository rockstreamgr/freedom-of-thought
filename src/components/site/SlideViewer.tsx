import { ChevronLeft, ChevronRight, Download, Maximize2 } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
    <Dialog>
      <div className="grid gap-8 lg:grid-cols-12">
        <div
          className="min-w-0 lg:col-span-8"
          role="group"
          aria-label={title}
          onKeyDown={onKeyDown}
        >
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
              <DialogTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-xl"
                  aria-label={t.media.fullSize}
                  title={t.media.fullSize}
                >
                  <Maximize2 />
                </Button>
              </DialogTrigger>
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

      <DialogContent
        closeLabel={t.media.close}
        closeClassName="right-4 top-4 flex h-11 w-11 items-center justify-center bg-gold text-gold-foreground opacity-100 shadow-sm hover:bg-gold-strong hover:text-gold-foreground hover:opacity-100 focus-visible:ring-gold focus-visible:ring-offset-navy data-[state=open]:bg-gold data-[state=open]:text-gold-foreground"
        className="flex h-[95dvh] w-[calc(100vw-2rem)] max-w-7xl flex-col gap-0 overflow-hidden border-navy-border bg-navy p-0 text-navy-foreground shadow-2xl sm:rounded-lg"
        onKeyDown={onKeyDown}
      >
        <div className="flex shrink-0 items-center border-b border-navy-border px-5 py-4 pr-20 sm:px-8 sm:pr-24">
          <DialogTitle
            lang={deck.lang}
            className="min-w-0 truncate font-serif text-xl text-navy-foreground sm:text-2xl"
          >
            {title}
          </DialogTitle>
          <DialogDescription className="sr-only">{text}</DialogDescription>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center p-4 sm:p-6">
          <img
            src={slideImage(deck, index)}
            alt={deck.slides[index]}
            lang={deck.lang}
            width={1600}
            height={900}
            className="h-full max-h-[85vh] w-full object-contain"
          />
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-navy-border px-5 py-4 sm:px-8">
          <p aria-live="polite" className="min-w-0 text-base text-navy-foreground">
            <span className="block font-semibold tabular-nums">
              {t.media.slide} {index + 1} {t.media.of} {deck.slides.length}
            </span>
            <span lang={deck.lang} className="block truncate text-navy-muted">
              {deck.slides[index]}
            </span>
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              type="button"
              variant="onNavy"
              size="icon-xl"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label={t.media.previous}
              title={t.media.previous}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="onNavy"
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
      </DialogContent>
    </Dialog>
  );
}
