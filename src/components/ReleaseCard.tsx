import Image from "next/image";
import Link from "next/link";
import { accentColor, typeLabel, type Release } from "@/data/releases";

export default function ReleaseCard({ release }: { release: Release }) {
  return (
    <Link
      href={`/music/${release.slug}`}
      className="group block overflow-hidden rounded-lg border border-ash bg-crypt"
      style={{ borderTopColor: accentColor[release.accent], borderTopWidth: 3 }}
    >
      {release.cover ? (
        <div className="relative aspect-square w-full">
          <Image
            src={release.cover}
            alt={`${release.title} cover art`}
            fill
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-fog">{typeLabel[release.type]}</p>
        <h3 className="mt-2 font-display text-xl group-hover:underline">{release.title}</h3>
        <p className="mt-1 text-sm text-fog">{release.year ?? "Year coming soon"}</p>
      </div>
    </Link>
  );
}
