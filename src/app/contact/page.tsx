import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">Contact</h1>
      {site.email ? (
        <a href={`mailto:${site.email}`} className="mt-6 inline-block underline">
          {site.email}
        </a>
      ) : (
        <p className="mt-6 text-fog">Contact details coming soon.</p>
      )}
    </div>
  );
}
