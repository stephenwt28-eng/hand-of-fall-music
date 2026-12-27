import type { Metadata } from "next";
import VideoCard from "@/components/VideoCard";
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
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
