import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { accentColor, getRelease, releases, typeLabel } from "@/data/releases";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const release = getRelease(slug);
  return {
    title: release?.title ?? "Release not found",
    description: release?.summary,
  };
}

export default async function ReleasePage({ params }: Props) {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Link href="/music" className="text-sm text-fog hover:text-bone">
        &larr; All music
      </Link>

      <div className="mt-8 h-1 w-16" style={{ backgroundColor: accentColor[release.accent] }} />

      {release.cover ? (
        <div className="relative mt-6 aspect-square w-48 overflow-hidden rounded">
          <Image
            src={release.cover}
            alt={`${release.title} cover art`}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="mt-6 flex aspect-square w-48 items-center justify-center rounded border border-dashed border-ash text-center text-xs text-fog">
          Cover art coming soon
        </div>
      )}

      <h1 className="mt-6 font-display text-4xl sm:text-5xl">{release.title}</h1>
      <p className="mt-2 text-fog">
        {typeLabel[release.type]} &middot; {release.releaseDate ?? release.year ?? "Year coming soon"}
        {release.duration ? <> &middot; {release.duration}</> : null}
      </p>

      <section className="mt-10">
        <h2 className="text-sm uppercase tracking-widest text-fog">Tracklist</h2>
        {release.tracks?.length ? (
          <ol className="mt-3 list-decimal space-y-1 pl-5">
            {release.tracks.map((track) => (
              <li key={track.title} className="flex justify-between gap-4">
                <span>{track.title}</span>
                {track.duration ? <span className="text-fog">{track.duration}</span> : null}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-fog">Tracklist coming soon.</p>
        )}
        {release.bonusTracks?.length ? (
          <>
            <h3 className="mt-6 text-xs uppercase tracking-widest text-fog">Bonus tracks</h3>
            <ol
              className="mt-3 list-decimal space-y-1 pl-5"
              start={(release.tracks?.length ?? 0) + 1}
            >
              {release.bonusTracks.map((track) => (
                <li key={track.title} className="flex justify-between gap-4">
                  <span>{track.title}</span>
                  {track.duration ? <span className="text-fog">{track.duration}</span> : null}
                </li>
              ))}
            </ol>
          </>
        ) : null}
      </section>

      <section className="mt-10">
        <h2 className="text-sm uppercase tracking-widest text-fog">Listen</h2>
        {release.links?.length ? (
          <ul className="mt-3 flex flex-wrap gap-3">
            {release.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  className="inline-block rounded border border-ash px-4 py-2 text-sm hover:border-bone"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-fog">Streaming links coming soon.</p>
        )}
      </section>
    </div>
  );
}
