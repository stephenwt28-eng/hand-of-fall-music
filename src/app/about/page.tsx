import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">About</h1>
      <p className="mt-6 text-fog">The story of {site.name} is coming soon.</p>
    </div>
  );
}
