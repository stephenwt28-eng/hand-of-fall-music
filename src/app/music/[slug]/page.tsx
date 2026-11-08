import type { Metadata } from "next";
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
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">{release.title}</h1>
      <p className="mt-2 text-fog">
        {typeLabel[release.type]} &middot; {release.year ?? "Year coming soon"}
      </p>

      <section className="mt-10">
        <h2 className="text-sm uppercase tracking-widest text-fog">Tracklist</h2>
        {release.tracks?.length ? (
          <ol className="mt-3 list-decimal space-y-1 pl-5">
            {release.tracks.map((track) => (
              <li key={track}>{track}</li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-fog">Tracklist coming soon.</p>
        )}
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
