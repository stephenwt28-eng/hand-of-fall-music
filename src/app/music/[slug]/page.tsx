import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandIcon from "@/components/BrandIcon";
import { getRelease, releases, typeLabel } from "@/data/releases";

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

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4 2.5v11l10-5.5z" />
    </svg>
  );
}

export default async function ReleasePage({ params }: Props) {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) notFound();

  const trackCount = release.tracks?.length ?? 0;

  const mainTracks =
    release.tracks?.length ? release.tracks : release.type === "single" ? [release] : [];

  const spotifyUrl = `https://open.spotify.com/search/${encodeURIComponent(
    `Hand of Fall ${release.title}`,
  )}`;
  const displayLinks = [{ label: "Spotify", url: spotifyUrl }, ...(release.links ?? [])];

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <Link
        href="/music"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-fog transition hover:text-bone"
      >
        &larr; All music
      </Link>

      <div className="mt-8 flex flex-col gap-10 sm:flex-row sm:items-center">
        <div className="w-full shrink-0 sm:w-auto">
          {release.cover ? (
            <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded shadow-[0_0_60px_-14px_var(--blood-bright)] sm:mx-0 sm:w-72 sm:max-w-none md:w-80 lg:w-96">
              <Image
                src={release.cover}
                alt={`${release.title} cover art`}
                fill
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, (min-width: 640px) 288px, 384px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded border border-dashed border-ash bg-crypt text-center text-xs text-fog sm:mx-0 sm:w-72 sm:max-w-none md:w-80 lg:w-96">
              Cover art
              <br />
              coming soon
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-widest text-[var(--blood-bright)]">
            {typeLabel[release.type]}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{release.title}</h1>
          <p className="mt-3 text-sm text-fog">
            {release.releaseDate ?? release.year ?? "Year coming soon"}
            {release.duration ? <> &middot; {release.duration}</> : null}
          </p>
        </div>
      </div>

      {mainTracks.length ? (
        <section className="mt-16">
          <h2 className="text-xs uppercase tracking-widest text-fog">Tracklist</h2>
          <div className="divider mt-3" />
          <ol className="mt-2">
            {mainTracks.map((track, i) => {
              const row = (
                <>
                  <span className="flex items-center gap-4">
                    {release.listenUrl ? (
                      <PlayIcon
                        className="h-3.5 w-3.5 shrink-0 text-fog transition-colors group-hover:text-[var(--blood-bright)]"
                      />
                    ) : null}
                    <span className="w-5 text-right text-xs tabular-nums text-[var(--blood-bright)]">
                      {i + 1}
                    </span>
                    <span>{track.title}</span>
                  </span>
                  {track.duration ? (
                    <span className="shrink-0 text-xs tabular-nums text-fog">{track.duration}</span>
                  ) : null}
                </>
              );
              const rowClass =
                "group flex items-center justify-between gap-4 border-b border-ash/60 px-1 py-3 transition-colors hover:bg-crypt/60";
              return (
                <li key={track.title}>
                  {release.listenUrl ? (
                    <a href={release.listenUrl} target="_blank" rel="noreferrer" className={rowClass}>
                      {row}
                    </a>
                  ) : (
                    <div className={rowClass}>{row}</div>
                  )}
                </li>
              );
            })}
          </ol>
          {release.bonusTracks?.length ? (
            <>
              <h3 className="mt-8 text-xs uppercase tracking-widest text-fog/70">Bonus tracks</h3>
              <ol className="mt-2">
                {release.bonusTracks.map((track, i) => {
                  const row = (
                    <>
                      <span className="flex items-center gap-4">
                        {release.listenUrl ? (
                          <PlayIcon className="h-3.5 w-3.5 shrink-0 text-fog transition-colors group-hover:text-[var(--blood-bright)]" />
                        ) : null}
                        <span className="w-5 text-right text-xs tabular-nums">{trackCount + i + 1}</span>
                        <span>{track.title}</span>
                      </span>
                      {track.duration ? (
                        <span className="shrink-0 text-xs tabular-nums text-fog">{track.duration}</span>
                      ) : null}
                    </>
                  );
                  const rowClass =
                    "group flex items-center justify-between gap-4 border-b border-ash/60 px-1 py-3 text-fog/90 transition-colors hover:bg-crypt/60";
                  return (
                    <li key={track.title}>
                      {release.listenUrl ? (
                        <a href={release.listenUrl} target="_blank" rel="noreferrer" className={rowClass}>
                          {row}
                        </a>
                      ) : (
                        <div className={rowClass}>{row}</div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </>
          ) : null}
        </section>
      ) : null}

      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-widest text-fog">Listen</h2>
        <div className="divider mt-3" />
        {release.listenUrl ? (
          <a
            href={release.listenUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded border border-ash px-5 py-2.5 text-sm uppercase tracking-widest transition hover:border-[var(--blood-bright)] hover:bg-[var(--blood-bright)] hover:text-night"
          >
            <BrandIcon label="Apple Music" className="h-4 w-4" />
            Open in Apple Music &rarr;
          </a>
        ) : null}
        <div className={release.listenUrl ? "mt-8" : "mt-5"}>
          <p className="text-xs uppercase tracking-widest text-fog/70">Also available on</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {displayLinks.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-ash px-4 py-2 text-sm uppercase tracking-wide transition hover:border-[var(--blood-bright)] hover:bg-[var(--blood-bright)] hover:text-night"
                >
                  <BrandIcon label={link.label} className="h-4 w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
