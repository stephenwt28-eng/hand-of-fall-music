import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--blood-bright)]">Reach out</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">Contact</h1>
      <div className="divider mt-8" />
      {site.email ? (
        <a
          href={`mailto:${site.email}`}
          className="mt-8 inline-block text-lg text-bone transition hover:text-[var(--blood-bright)]"
        >
          {site.email}
        </a>
      ) : (
        <p className="mt-8 text-fog">Contact details coming soon.</p>
      )}
    </div>
  );
}
