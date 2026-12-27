"use client";

import { useState } from "react";
import Image from "next/image";
import type { Video } from "@/data/videos";

export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-ash bg-crypt">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title}`}
            className="group absolute inset-0 h-full w-full"
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
              unoptimized
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-night/20 transition-colors group-hover:bg-night/10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--blood-bright)] shadow-lg transition-transform group-hover:scale-110">
                <svg viewBox="0 0 16 16" fill="var(--color-night)" className="ml-0.5 h-5 w-5">
                  <path d="M4 2.5v11l10-5.5z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <h2 className="mt-3 text-sm text-bone">{video.title}</h2>
    </div>
  );
}
