import { Download, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { audioOverview } from "@/content/media";
import { useI18n } from "@/i18n";

const SPEEDS = [1, 1.25, 1.5, 2] as const;
const SKIP_SECONDS = 15;

function formatTime(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function AudioPlayer() {
  const { t } = useI18n();
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(audioOverview.durationSeconds);
  const [speed, setSpeed] = useState<number>(1);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  // The file can fail before React attaches onError to the server-rendered element.
  useEffect(() => {
    if (audio.current?.error) setFailed(true);
  }, []);

  const toggle = () => {
    const element = audio.current;
    if (!element) return;
    if (!element.paused) return element.pause();
    element.play().catch((error: unknown) => {
      // Pausing while the file is still loading rejects play(); that is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      console.error(error);
      setFailed(true);
    });
  };

  const seek = (seconds: number) => {
    const next = Math.min(duration, Math.max(0, seconds));
    if (audio.current) audio.current.currentTime = next;
    setTime(next);
  };

  const nextSpeed = () => {
    const next = SPEEDS[(SPEEDS.findIndex((value) => value === speed) + 1) % SPEEDS.length] ?? 1;
    if (audio.current) audio.current.playbackRate = next;
    setSpeed(next);
  };

  const toggleMute = () => {
    if (audio.current) audio.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div
      role="group"
      aria-label={t.media.audioTitle}
      className="mt-6 border bg-background p-5 sm:p-6"
    >
      <audio
        ref={audio}
        src={audioOverview.file}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) {
            setDuration(event.currentTarget.duration);
          }
        }}
        onError={() => setFailed(true)}
      />

      <Slider
        value={[time]}
        max={duration}
        step={1}
        onValueChange={([value]) => value !== undefined && seek(value)}
        aria-label={t.media.seek}
        aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
        className="h-6 cursor-pointer"
      />
      <div className="mt-1 flex justify-between text-sm text-muted-foreground tabular-nums">
        <span>{formatTime(time)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Button
          variant="outline"
          onClick={nextSpeed}
          aria-label={`${t.media.speed}: ${speed}×`}
          title={t.media.speed}
          className="h-11 w-14 px-0 sm:w-16 text-base tabular-nums"
        >
          {speed}×
        </Button>
        <div className="flex items-center gap-1 sm:gap-3">
          <Button
            variant="ghost"
            size="icon-xl"
            onClick={() => seek(time - SKIP_SECONDS)}
            aria-label={t.media.back}
            title={t.media.back}
          >
            <RotateCcw />
          </Button>
          <Button
            onClick={toggle}
            aria-label={playing ? t.media.pause : t.media.play}
            className="h-16 w-16 rounded-full [&_svg]:size-7"
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button
            variant="ghost"
            size="icon-xl"
            onClick={() => seek(time + SKIP_SECONDS)}
            aria-label={t.media.forward}
            title={t.media.forward}
          >
            <RotateCw />
          </Button>
        </div>
        <Button
          variant="outline"
          onClick={toggleMute}
          aria-label={muted ? t.media.unmute : t.media.mute}
          title={muted ? t.media.unmute : t.media.mute}
          className="h-11 w-14 px-0 sm:w-16 [&_svg]:size-5"
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </Button>
      </div>

      {failed && (
        <p role="alert" className="mt-4 text-base text-destructive">
          {t.media.audioError}
        </p>
      )}
      <a
        href={audioOverview.file}
        download={audioOverview.downloadName}
        className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
      >
        <Download aria-hidden className="size-4" />
        {t.media.downloadAudio}
      </a>
    </div>
  );
}
