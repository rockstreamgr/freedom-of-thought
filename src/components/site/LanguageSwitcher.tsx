import { Link } from "@tanstack/react-router";

import { LANGUAGES, useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

/** Each language has its own address (?lang=fr), so a translated page can be shared. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, t } = useI18n();

  return (
    <nav aria-label={t.common.language} className={cn("flex", className)}>
      {LANGUAGES.map(({ code, name }) => (
        <Link
          key={code}
          to="/"
          search={(prev) => ({ ...prev, lang: code })}
          resetScroll={false}
          replace
          lang={code}
          hrefLang={code}
          aria-label={name}
          aria-current={code === lang ? "true" : undefined}
          title={name}
          className={cn(
            "flex h-11 min-w-10 items-center justify-center border-b-2 border-transparent px-2 text-sm font-semibold uppercase text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
            code === lang && "border-gold-strong text-primary",
          )}
        >
          {code}
        </Link>
      ))}
    </nav>
  );
}
