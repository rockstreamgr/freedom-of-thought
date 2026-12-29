import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { IccFeature } from "@/components/site/IccFeature";
import { MediaHub, toMediaTab, type MediaTab } from "@/components/site/MediaHub";
import { Prize } from "@/components/site/Prize";
import { Quiz } from "@/components/site/Quiz";
import { Timeline } from "@/components/site/Timeline";
import { toTimelineFilter, type TimelineFilter } from "@/content/timeline";
import { getDictionary, LanguageProvider, toLang, type Lang } from "@/i18n";

interface HomeSearch {
  lang?: Lang;
  media?: MediaTab;
  filter?: TimelineFilter;
}

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  // Defaults stay out of the URL, so the plain address is the English page.
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const lang = toLang(search["lang"]);
    const media = toMediaTab(search["media"]);
    const filter = toTimelineFilter(search["filter"]);
    return {
      ...(lang !== "en" && { lang }),
      ...(media !== "school" && { media }),
      ...(filter !== "all" && { filter }),
    };
  },
  head: ({ match }) => {
    const { title, description } = getDictionary(toLang(match.search.lang)).meta;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Home,
});

function Home() {
  const { lang, media, filter } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <LanguageProvider lang={toLang(lang)}>
      <Header />
      <main id="content">
        <Hero />
        <Prize />
        <MediaHub
          tab={toMediaTab(media)}
          onTabChange={(next) =>
            navigate({
              to: ".",
              search: (prev) => ({ ...prev, media: next }),
              replace: true,
              resetScroll: false,
            })
          }
        />
        <Timeline
          filter={toTimelineFilter(filter)}
          onFilterChange={(next) =>
            navigate({
              to: ".",
              search: (prev) => ({ ...prev, filter: next }),
              replace: true,
              resetScroll: false,
            })
          }
        />
        <IccFeature />
        <Quiz />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
