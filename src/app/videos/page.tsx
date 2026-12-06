import type { Metadata } from "next";
import { videos } from "@/data/videos";

export const metadata: Metadata = { title: "Videos" };

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--blood-bright)]">Watch</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">Videos</h1>
      <div className="divider mt-8" />

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <div key={video.id}>
            <div className="relative aspect-video overflow-hidden rounded-lg border border-ash bg-crypt">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <h2 className="mt-3 text-sm text-bone">{video.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
