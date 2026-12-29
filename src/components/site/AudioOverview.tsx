import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { audioOverview } from "@/content/media";
import { useI18n } from "@/i18n";

import { AudioPlayer } from "./AudioPlayer";

type Transcript = { status: "idle" | "loading" | "error" } | { status: "ready"; text: string };

const TRIGGER = "py-4 font-serif text-lg font-semibold text-navy";

export function AudioOverview() {
  const { t } = useI18n();
  const [transcript, setTranscript] = useState<Transcript>({ status: "idle" });

  const loadTranscript = async () => {
    if (transcript.status === "loading" || transcript.status === "ready") return;
    setTranscript({ status: "loading" });
    try {
      const response = await fetch(audioOverview.transcript);
      if (!response.ok) throw new Error(`Transcript request failed: ${response.status}`);
      setTranscript({ status: "ready", text: await response.text() });
    } catch (error) {
      console.error(error);
      setTranscript({ status: "error" });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <p className="inline-block bg-gold px-2.5 py-1 text-sm font-semibold text-gold-foreground">
          {t.media.audioBadge}
        </p>
        <h3 lang="en" className="mt-3 text-2xl font-semibold text-navy lg:text-3xl">
          {t.media.audioTitle}
        </h3>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">{t.media.audioText}</p>
        <AudioPlayer />
      </div>

      <Accordion
        type="multiple"
        defaultValue={["points"]}
        onValueChange={(open) => open.includes("transcript") && void loadTranscript()}
        className="min-w-0 border-t lg:col-span-5"
      >
        <AccordionItem value="points">
          <AccordionTrigger className={TRIGGER}>{t.media.keyPointsTitle}</AccordionTrigger>
          <AccordionContent>
            <ul className="list-disc space-y-2 pl-5 text-base marker:text-gold-strong">
              {Object.entries(t.media.keyPoints).map(([id, point]) => (
                <li key={id}>{point}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="check">
          <AccordionTrigger className={TRIGGER}>{t.media.checkTitle}</AccordionTrigger>
          <AccordionContent>
            <p className="text-base">{t.media.checkIntro}</p>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-base marker:text-gold-strong">
              {Object.entries(t.media.checks).map(([id, check]) => (
                <li key={id}>{check}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="transcript">
          <AccordionTrigger className={TRIGGER}>{t.media.transcriptTitle}</AccordionTrigger>
          <AccordionContent>
            <p className="text-sm text-muted-foreground">{t.media.transcriptNote}</p>
            {transcript.status === "ready" ? (
              <div
                lang="en"
                tabIndex={0}
                role="region"
                aria-label={t.media.transcriptTitle}
                className="mt-3 max-h-96 space-y-3 overflow-y-auto border bg-background p-4 text-base"
              >
                {transcript.text
                  .trim()
                  .split("\n\n")
                  .map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
              </div>
            ) : (
              <p role="status" className="mt-3 text-base">
                {transcript.status === "error"
                  ? t.media.transcriptError
                  : t.media.transcriptLoading}
              </p>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
