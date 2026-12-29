import { Link } from "@tanstack/react-router";
import { ArrowDown, Headphones } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

import { Hemicycle } from "./Hemicycle";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className="overflow-hidden bg-primary text-primary-foreground">
      <div className="shell grid gap-12 pt-12 pb-10 sm:pt-16 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-24 lg:pb-16">
        <div className="lg:col-span-6">
          <p className="inline-block border-l-4 border-gold pl-3 text-base leading-snug">
            <span className="font-semibold">{t.common.project}</span>
            <br />
            {t.common.school}
          </p>
          <h1 className="mt-8 text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl xl:text-8xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg text-navy-muted sm:text-xl">{t.hero.lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild variant="gold" size="xl">
              <a href="#timeline">
                {t.hero.ctaTimeline}
                <ArrowDown aria-hidden />
              </a>
            </Button>
            <Button asChild variant="onNavy" size="xl">
              <Link to="/" hash="media" search={(prev) => ({ ...prev, media: "audio" })}>
                <Headphones aria-hidden />
                {t.hero.ctaAudio}
              </Link>
            </Button>
          </div>
        </div>

        <figure className="lg:col-span-6 lg:-mr-10">
          <div className="relative">
            <Hemicycle label={t.hero.seats} />
            <div className="absolute inset-x-0 bottom-0 text-center">
              <p className="font-serif text-2xl leading-none font-semibold tabular-nums sm:text-5xl lg:text-4xl xl:text-5xl">
                {t.hero.amount}
              </p>
              <p className="mx-auto mt-1 max-w-28 text-xs leading-tight text-navy-muted sm:mt-2 sm:max-w-44 sm:text-base">
                {t.hero.amountNote}
              </p>
            </div>
          </div>
          <figcaption className="mx-auto mt-6 max-w-[54ch] text-center text-sm text-navy-muted">
            {t.hero.seats}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
