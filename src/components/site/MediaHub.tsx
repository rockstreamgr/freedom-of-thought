import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notebookDeck, schoolDeck } from "@/content/media";
import { useI18n } from "@/i18n";

import { AudioOverview } from "./AudioOverview";
import { SlideViewer } from "./SlideViewer";

const TABS = ["school", "notebook", "audio"] as const;
export type MediaTab = (typeof TABS)[number];

export function toMediaTab(value: unknown): MediaTab {
  return TABS.find((tab) => tab === value) ?? "school";
}

interface MediaHubProps {
  tab: MediaTab;
  onTabChange: (tab: MediaTab) => void;
}

export function MediaHub({ tab, onTabChange }: MediaHubProps) {
  const { t } = useI18n();

  return (
    <section id="media" className="border-y bg-card">
      <div className="shell py-16 lg:py-28">
        <h2 className="section-title text-navy">{t.media.title}</h2>
        <p className="mt-4 text-xl text-muted-foreground">{t.media.lede}</p>

        <Tabs
          value={tab}
          onValueChange={(value) => onTabChange(toMediaTab(value))}
          className="mt-10"
        >
          <TabsList className="grid h-auto w-full justify-stretch rounded-none bg-transparent p-0 sm:grid-cols-3">
            {TABS.map((id) => (
              <TabsTrigger
                key={id}
                value={id}
                className="min-h-12 justify-start rounded-none border border-b-0 px-5 py-3 text-base font-semibold whitespace-normal last:border-b data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none sm:border-b sm:not-first:border-l-0"
              >
                {t.media.tabs[id]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="school" className="mt-8">
            <SlideViewer
              deck={schoolDeck}
              title={t.media.schoolTitle}
              text={t.media.schoolText}
              badge={t.media.schoolLang}
            />
          </TabsContent>
          <TabsContent value="notebook" className="mt-8">
            <SlideViewer
              deck={notebookDeck}
              title={t.media.notebookTitle}
              text={t.media.notebookText}
              badge={t.media.notebookLang}
            />
          </TabsContent>
          {/* Stays mounted so the recording keeps playing while the visitor looks at slides. */}
          <TabsContent value="audio" forceMount className="mt-8 data-[state=inactive]:hidden">
            <AudioOverview />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
