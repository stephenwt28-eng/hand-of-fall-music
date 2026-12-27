"use client";

import { useEffect, useRef, useState } from "react";
import type { Track } from "@/data/releases";

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4 2.5v11l10-5.5z" />
    </svg>
  );
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />
    </svg>
  );
}

type Props = {
  tracks: Track[];
  listenUrl?: string;
  startIndex?: number;
  dimmed?: boolean;
};

export default function Tracklist({ tracks, listenUrl, startIndex = 0, dimmed = false }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    const handleEnded = () => setPlayingIndex(null);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = (index: number, previewUrl?: string) => {
    const audio = audioRef.current;
    if (!audio || !previewUrl) return;

    if (playingIndex === index) {
      audio.pause();
      setPlayingIndex(null);
      return;
    }

    // Skip a little into the clip instead of always starting at frame one —
    // Apple's preview sometimes is just the track's literal intro.
    const seekAndPlay = () => {
      if (audio.src !== previewUrl) return;
      audio.currentTime = Number.isFinite(audio.duration) ? Math.min(audio.duration * 0.15, 8) : 0;
      audio.play().catch(() => setPlayingIndex(null));
    };

    if (audio.src === previewUrl && audio.readyState >= 1) {
      seekAndPlay();
    } else {
      audio.src = previewUrl;
      audio.addEventListener("loadedmetadata", seekAndPlay, { once: true });
    }
    setPlayingIndex(index);
  };

  return (
    <ol className="mt-2">
      {tracks.map((track, i) => {
        const trackUrl =
          listenUrl && track.appleTrackId ? `${listenUrl}?i=${track.appleTrackId}` : listenUrl;
        const isPlaying = playingIndex === i;
        const rowClass = `group flex items-center justify-between gap-4 border-b border-ash/60 px-1 py-3 transition-colors hover:bg-crypt/60 ${
          dimmed ? "text-fog/90" : ""
        }`;

        return (
          <li key={`${i}-${track.title}`} className={rowClass}>
            <span className="flex min-w-0 items-center gap-4">
              {track.previewUrl ? (
                <button
                  type="button"
                  onClick={() => togglePlay(i, track.previewUrl)}
                  aria-label={isPlaying ? `Pause ${track.title}` : `Play preview of ${track.title}`}
                  aria-pressed={isPlaying}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ash text-fog transition-colors hover:border-[var(--blood-bright)] hover:text-[var(--blood-bright)]"
                >
                  {isPlaying ? (
                    <PauseIcon className="h-3 w-3" />
                  ) : (
                    <PlayIcon className="h-3 w-3" />
                  )}
                </button>
              ) : (
                <span className="w-6 shrink-0" aria-hidden="true" />
              )}
              <span
                className={`w-5 text-right text-xs tabular-nums ${
                  dimmed ? "" : "text-[var(--blood-bright)]"
                }`}
              >
                {startIndex + i + 1}
              </span>
              {trackUrl ? (
                <a
                  href={trackUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 truncate transition-colors hover:text-[var(--blood-bright)]"
                >
                  {track.title}
                </a>
              ) : (
                <span className="min-w-0 truncate">{track.title}</span>
              )}
            </span>
            {track.duration ? (
              <span className="shrink-0 text-xs tabular-nums text-fog">{track.duration}</span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
