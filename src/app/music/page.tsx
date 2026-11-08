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
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="font-display text-4xl">Music</h1>
      {groups.map((group) => (
        <section key={group.type} className="mt-12">
          <h2 className="text-sm uppercase tracking-widest text-fog">{group.heading}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {releases
              .filter((release) => release.type === group.type)
              .map((release) => (
                <ReleaseCard key={release.slug} release={release} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
