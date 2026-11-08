import Link from "next/link";
import { accentColor, typeLabel, type Release } from "@/data/releases";

export default function ReleaseCard({ release }: { release: Release }) {
  return (
    <Link
      href={`/music/${release.slug}`}
      className="group block rounded-lg border border-ash bg-crypt p-5"
      style={{ borderTopColor: accentColor[release.accent], borderTopWidth: 3 }}
    >
      <p className="text-xs uppercase tracking-widest text-fog">{typeLabel[release.type]}</p>
      <h3 className="mt-2 font-display text-xl group-hover:underline">{release.title}</h3>
      <p className="mt-1 text-sm text-fog">{release.year ?? "Year coming soon"}</p>
    </Link>
  );
}
