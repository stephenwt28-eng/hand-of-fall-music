import Image from "next/image";
import Link from "next/link";
import type { Release } from "@/data/releases";

export default function ReleaseCard({ release }: { release: Release }) {
  return (
    <Link href={`/music/${release.slug}`} className="group block">
      <div className="relative aspect-square w-full overflow-hidden bg-night">
        {release.cover ? (
          <Image
            src={release.cover}
            alt={`${release.title} cover art`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,var(--color-ash),var(--color-night))]">
            <span className="font-display text-xs uppercase tracking-widest text-fog/70">
              Cover coming soon
            </span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 shadow-[inset_0_0_0_1px_var(--blood-bright),0_0_50px_-10px_var(--blood-bright)] transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-display text-xl leading-snug text-bone transition-colors group-hover:text-[var(--blood-bright)]">
          {release.title}
        </h3>
        <p className="mt-1.5 text-sm text-fog">{release.year ?? "Year coming soon"}</p>
      </div>
    </Link>
  );
}
