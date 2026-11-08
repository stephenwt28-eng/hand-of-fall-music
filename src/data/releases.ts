export type ReleaseType = "album" | "ep" | "single";
export type Accent = "frost" | "ember" | "stone" | "oxblood" | "raven" | "fog";

export type Release = {
  slug: string;
  title: string;
  type: ReleaseType;
  accent: Accent;
  year?: number;
  summary?: string;
  parts?: string[];
  tracks?: string[];
  links?: { label: string; url: string }[];
};

export const releases: Release[] = [
  { slug: "tainted-legacy", title: "Tainted Legacy", type: "album", accent: "oxblood" },
  { slug: "sepulchral", title: "Sepulchral", type: "album", accent: "stone" },
  { slug: "welcome-to-pumpkin-vale", title: "Welcome to Pumpkin Vale", type: "album", accent: "ember" },
  { slug: "dreams-of-winter", title: "Dreams of Winter", type: "ep", accent: "frost" },
  { slug: "adhoc", title: "Adhoc", type: "single", accent: "fog" },
  {
    slug: "myth-of-black-raven-ruins",
    title: "Myth of Black Raven Ruins",
    type: "single",
    accent: "raven",
  },
];

export const typeLabel: Record<ReleaseType, string> = {
  album: "Studio album",
  ep: "EP",
  single: "Single",
};

export const accentColor: Record<Accent, string> = {
  frost: "var(--accent-frost)",
  ember: "var(--accent-ember)",
  stone: "var(--accent-stone)",
  oxblood: "var(--accent-oxblood)",
  raven: "var(--accent-raven)",
  fog: "var(--accent-fog)",
};

export function getRelease(slug: string) {
  return releases.find((release) => release.slug === slug);
}
