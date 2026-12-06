import type { Metadata } from "next";
import ReleaseCard from "@/components/ReleaseCard";
import { releases, type ReleaseType } from "@/data/releases";

export const metadata: Metadata = { title: "Music" };

const groups: { type: ReleaseType; heading: string }[] = [
  { type: "album", heading: "Studio albums" },
  { type: "ep", heading: "EPs" },
  { type: "single", heading: "Singles" },
];

export default function MusicPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--blood-bright)]">Discography</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">Music</h1>

      {groups.map((group) => {
        const groupReleases = releases.filter((release) => release.type === group.type);
        if (!groupReleases.length) return null;
        return (
          <section key={group.type} className="mt-20 first:mt-16">
            <div className="flex items-baseline gap-4">
              <h2 className="font-display text-xl text-bone">{group.heading}</h2>
              <span className="text-xs tracking-widest text-fog">{groupReleases.length}</span>
            </div>
            <div className="divider mt-4" />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {groupReleases.map((release) => (
                <ReleaseCard key={release.slug} release={release} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
