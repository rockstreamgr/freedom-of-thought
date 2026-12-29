import { photos } from "@/content/photos";
import { getSources } from "@/content/sources";
import { useI18n } from "@/i18n";

const LINK = "underline decoration-navy-border underline-offset-4 hover:decoration-gold";

export function Footer() {
  const { lang, t } = useI18n();

  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="shell py-16 lg:py-24">
        <h2 className="text-lg text-navy-muted">{t.footer.creditsTitle}</h2>
        <ul className="mt-3 grid gap-x-8 gap-y-2 font-serif text-2xl font-semibold sm:grid-cols-2 lg:text-3xl">
          {Object.entries(t.footer.names).map(([id, name]) => (
            <li key={id}>{name}</li>
          ))}
        </ul>
        <p className="mt-5 text-lg text-navy-muted">
          {t.common.school}. {t.common.project}.
        </p>

        <div className="mt-14 grid gap-12 border-t border-navy-border pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 className="text-xl font-semibold">{t.footer.sourcesTitle}</h3>
            <ul className="mt-3 space-y-1 text-base text-navy-muted">
              {getSources(lang).map(({ id, url }) => (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-block py-1.5 ${LINK}`}
                  >
                    {t.footer.sources[id]}
                    <span className="sr-only"> ({t.common.newTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="text-xl font-semibold">{t.footer.rightsTitle}</h3>
            <div className="mt-3 max-w-[60ch] space-y-3 text-base text-navy-muted">
              <p>{t.footer.rights}</p>
              <p>{t.footer.privacy}</p>
              <p>{t.footer.independent}</p>
            </div>
          </div>
          <div className="lg:col-span-4">
            <h3 className="text-xl font-semibold">{t.footer.photosTitle}</h3>
            <ul className="mt-3 text-sm text-navy-muted">
              {Object.entries(photos).map(([id, photo]) => (
                <li key={id}>
                  <a
                    href={photo.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-block py-1 ${LINK}`}
                  >
                    {photo.subject}: {photo.credit}, {photo.licence}
                    <span className="sr-only"> ({t.common.newTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
