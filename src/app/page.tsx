import Link from "next/link";
import ReleaseCard from "@/components/ReleaseCard";
import { releases } from "@/data/releases";
import { site } from "@/data/site";

const buttonClass = [
  "mt-8 inline-block rounded border border-bone px-5 py-2",
  "text-sm uppercase tracking-widest hover:bg-bone hover:text-night",
].join(" ");

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <section>
        <h1 className="font-display text-5xl uppercase tracking-widest sm:text-7xl">{site.name}</h1>
        <p className="mt-4 max-w-xl text-fog">{site.tagline}</p>
        <Link href="/music" className={buttonClass}>
          Explore the music
        </Link>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl">Releases</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {releases.map((release) => (
            <ReleaseCard key={release.slug} release={release} />
          ))}
        </div>
      </section>
    </div>
  );
}
