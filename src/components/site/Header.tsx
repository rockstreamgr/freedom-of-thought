import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/i18n";

import { LanguageSwitcher } from "./LanguageSwitcher";

const SECTIONS = ["prize", "media", "timeline", "icc", "quiz"] as const;

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-gold-foreground"
      >
        {t.common.skip}
      </a>
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img src="/favicon.svg" alt="" width={36} height={36} className="shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-lg font-semibold text-navy">
              {t.common.siteName}
            </span>
            <span className="block truncate text-xs text-muted-foreground">{t.common.project}</span>
          </span>
        </a>

        <nav aria-label={t.common.menu} className="hidden items-center lg:flex">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="flex h-11 items-center px-3 text-base font-medium text-foreground underline-offset-8 transition-colors hover:text-primary hover:underline hover:decoration-gold-strong hover:decoration-2 xl:px-4"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <LanguageSwitcher className="hidden sm:flex" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-xl"
                className="lg:hidden"
                aria-label={t.common.openMenu}
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              closeLabel={t.common.closeMenu}
              aria-describedby={undefined}
              className="flex w-[min(20rem,85vw)] flex-col"
            >
              <SheetTitle className="font-serif text-xl">{t.common.menu}</SheetTitle>
              <nav aria-label={t.common.menu} className="mt-4 border-t">
                {SECTIONS.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block border-b py-3.5 font-serif text-xl hover:text-primary"
                  >
                    {t.nav[id]}
                  </a>
                ))}
              </nav>
              <div className="mt-auto">
                <p className="text-sm text-muted-foreground">{t.common.language}</p>
                <LanguageSwitcher className="-ml-2 mt-1" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
