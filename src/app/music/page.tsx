import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReleaseCard from "@/components/ReleaseCard";
import { getLatestByType, releases, typeLabel, type ReleaseType } from "@/data/releases";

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

        const featured = getLatestByType(group.type);
        const rest = groupReleases.filter((release) => release.slug !== featured?.slug);

        return (
          <section key={group.type} className="mt-20 first:mt-16">
            <div className="flex items-baseline gap-4">
              <h2 className="font-display text-xl text-bone">{group.heading}</h2>
              <span className="text-xs tracking-widest text-fog">{groupReleases.length}</span>
            </div>
            <div className="divider mt-4" />

            {featured ? (
              <Link
                href={`/music/${featured.slug}`}
                className="group mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10"
              >
                <div className="relative mx-auto aspect-square w-full max-w-[260px] shrink-0 overflow-hidden shadow-[0_0_45px_-12px_var(--blood-bright)] sm:mx-0">
                  {featured.cover ? (
                    <Image
                      src={featured.cover}
                      alt={`${featured.title} cover art`}
                      fill
                      sizes="260px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,var(--color-ash),var(--color-night))]">
                      <span className="font-display text-xs uppercase tracking-widest text-fog/70">
                        Cover coming soon
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center text-center sm:text-left">
                  <p className="text-xs uppercase tracking-widest text-[var(--blood-bright)]">
                    Latest {typeLabel[featured.type].toLowerCase()} &middot; {featured.year}
                  </p>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl">{featured.title}</h3>
                  {featured.duration ? (
                    <p className="mt-2 text-sm text-fog">{featured.duration}</p>
                  ) : null}
                  <p className="mt-6 inline-flex items-center justify-center gap-2 text-sm uppercase tracking-widest text-bone/80 transition group-hover:text-[var(--blood-bright)] sm:justify-start">
                    View release <span aria-hidden="true">&rarr;</span>
                  </p>
                </div>
              </Link>
            ) : null}

            {rest.length ? (
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((release) => (
                  <ReleaseCard key={release.slug} release={release} />
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
