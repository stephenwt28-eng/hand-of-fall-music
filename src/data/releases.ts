export type ReleaseType = "album" | "ep" | "single";
export type Accent =
  | "frost"
  | "ember"
  | "stone"
  | "oxblood"
  | "raven"
  | "fog"
  | "cinder"
  | "moss"
  | "verdigris"
  | "amber"
  | "plum"
  | "indigo"
  | "crimson"
  | "sage"
  | "copper"
  | "rose"
  | "sky";

export type Track = { title: string; duration?: string };

export type Release = {
  slug: string;
  title: string;
  type: ReleaseType;
  accent: Accent;
  cover?: string;
  year?: number;
  releaseDate?: string;
  duration?: string;
  summary?: string;
  parts?: string[];
  tracks?: Track[];
  bonusTracks?: Track[];
  links?: { label: string; url: string }[];
};

export const releases: Release[] = [
  {
    slug: "tainted-legacy",
    title: "Tainted Legacy (Redux)",
    type: "album",
    accent: "oxblood",
    cover: "/covers/cover_Tainted_Legacy.jpeg",
    year: 2024,
    releaseDate: "October 17, 2024",
    duration: "1 hour, 50 minutes",
    tracks: [
      { title: "Awake in Darkness", duration: "4:00" },
      { title: "Nobody Wants To Be Here", duration: "5:50" },
      { title: "Relic", duration: "7:55" },
      { title: "Ingrates", duration: "6:13" },
      { title: "Robbed Innocence", duration: "6:29" },
      { title: "Tainted Legacy", duration: "7:00" },
      { title: "Escapade", duration: "5:46" },
      { title: "Wounds", duration: "7:49" },
      { title: "Starve", duration: "8:18" },
      { title: "Celebration of Nothing", duration: "6:15" },
      { title: "Rot", duration: "3:04" },
      { title: "(B)ode", duration: "15:31" },
    ],
    bonusTracks: [
      { title: "Dark Days", duration: "3:15" },
      { title: "Mulch", duration: "6:46" },
      { title: "Descent", duration: "3:12" },
      { title: "Red Feel", duration: "5:05" },
      { title: "Disaster", duration: "8:01" },
    ],
  },
  {
    slug: "sepulchral",
    title: "Sepulchral",
    type: "album",
    accent: "stone",
    cover: "/covers/cover_Sepulchral.png",
    year: 2025,
    releaseDate: "October 10, 2025",
    duration: "1 hour, 30 minutes",
    tracks: [
      { title: "When That Moon Is Full", duration: "4:45" },
      { title: "Jacks & Wolves", duration: "6:25" },
      { title: "Domum", duration: "6:49" },
      { title: "Memorybank", duration: "6:25" },
      { title: "Glare of the Hunter's Moon", duration: "5:30" },
      { title: "Cobwebs", duration: "6:04" },
      { title: "Lost", duration: "5:27" },
      { title: "Crossroads", duration: "8:31" },
      { title: "Tfiitl", duration: "6:59" },
      { title: "Dread", duration: "4:24" },
      { title: "Sepulchral", duration: "17:15" },
      { title: "A Blessing & A Curse", duration: "11:18" },
    ],
  },
  {
    slug: "welcome-to-pumpkin-vale",
    title: "Welcome to Pumpkin Vale",
    type: "album",
    accent: "ember",
    cover: "/covers/cover_Welcome_to_Pumpkin_Vale.png",
    year: 2026,
    releaseDate: "October 16, 2026",
    duration: "1 hour, 16 minutes",
    tracks: [
      { title: "Pumpkin Vale", duration: "6:21" },
      { title: "Carve", duration: "8:04" },
      { title: "Manor", duration: "9:08" },
      { title: "Liars at the Altar", duration: "5:33" },
      { title: "Sleep Paralysis Demons", duration: "3:52" },
      { title: "LDB MMXXVI", duration: "5:01" },
      { title: "Orange Metal", duration: "6:04" },
      { title: "Jack's Massive Headache", duration: "10:11" },
      { title: "Inquisitors", duration: "4:45" },
      { title: "It All Burns", duration: "17:31" },
    ],
  },
  {
    slug: "dreams-of-winter-pt-i",
    title: "Dreams of Winter, pt. I",
    type: "ep",
    accent: "frost",
    cover: "/covers/cover_Dreams_of_Winter_pt_I.jpeg",
    year: 2024,
    releaseDate: "December 13, 2024",
    duration: "29 minutes",
    tracks: [
      { title: "First Snow", duration: "3:49" },
      { title: "Serenity Bowl", duration: "4:17" },
      { title: "Flashes", duration: "4:43" },
      { title: "Reverence", duration: "3:41" },
      { title: "No Wish To Leave", duration: "5:19" },
      { title: "One More Free Fall", duration: "7:20" },
    ],
  },
  {
    slug: "dreams-of-winter-pt-ii",
    title: "Dreams of Winter, pt. II",
    type: "ep",
    accent: "frost",
    cover: "/covers/cover_Dreams_of_Winter_pt_II.png",
    year: 2025,
    releaseDate: "December 2, 2025",
    duration: "31 minutes",
    tracks: [
      { title: "Buckwild", duration: "4:31" },
      { title: "Pawprints", duration: "4:26" },
      { title: "Cabin Fever", duration: "4:14" },
      { title: "Scale & Shed", duration: "4:20" },
      { title: "Blizzard", duration: "4:04" },
      { title: "Coldheart", duration: "9:00" },
    ],
  },
  {
    slug: "dreams-of-winter-pt-iii",
    title: "Dreams of Winter, pt. III",
    type: "ep",
    accent: "frost",
    cover: "/covers/cover_Dreams_of_Winter_pt_III.png",
    year: 2025,
    releaseDate: "December 22, 2025",
    duration: "28 minutes",
    tracks: [
      { title: "Christmas at Gma's", duration: "4:37" },
      { title: "Where the Colors Emanate", duration: "6:06" },
      { title: "Belle Ave", duration: "4:41" },
      { title: "Ornaments of Renewal", duration: "4:11" },
      { title: "Reason for the Season", duration: "8:44" },
    ],
  },
  {
    slug: "no-one-nowhere",
    title: "No One Nowhere",
    type: "ep",
    accent: "sage",
    cover: "/covers/cover_No_One_Nowhere.png",
    year: 2025,
    releaseDate: "July 18, 2025",
    duration: "25 minutes",
    tracks: [
      { title: "Indigo", duration: "4:44" },
      { title: "Cascade", duration: "3:31" },
      { title: "Tires", duration: "4:37" },
      { title: "Soare", duration: "4:12" },
      { title: "Mirror Water", duration: "4:26" },
      { title: "Rampage", duration: "3:45" },
    ],
  },
  {
    slug: "safe-up-there",
    title: "Safe Up There?",
    type: "ep",
    accent: "copper",
    cover: "/covers/cover_Safe_Up_There.png",
    year: 2025,
    releaseDate: "April 11, 2025",
    duration: "28 minutes",
    tracks: [
      { title: "Is It Safe Up There?", duration: "5:36" },
      { title: "Dolent No More", duration: "4:21" },
      { title: "Recess", duration: "4:03" },
      { title: "Gone But Not Forgotten", duration: "3:54" },
      { title: "Caught In Two Minds", duration: "4:11" },
      { title: "For the Greatest Moments", duration: "6:47" },
    ],
  },
  {
    slug: "abandon-and-let-burn-all-those-conduits",
    title: "Abandon & Let Burn All Those Conduits",
    type: "single",
    accent: "cinder",
    cover: "/covers/cover_Abandon_and_Let_Burn_All_Those_Conduits.jpg",
    year: 2026,
    releaseDate: "October 31, 2026",
    duration: "8:17",
  },
  {
    slug: "adhoc",
    title: "Adhoc",
    type: "single",
    accent: "fog",
    cover: "/covers/cover_Adhoc.png",
    year: 2026,
    releaseDate: "February 13, 2026",
    duration: "5:00",
  },
  {
    slug: "carve",
    title: "Carve",
    type: "single",
    accent: "moss",
    year: 2026,
    releaseDate: "September 21, 2026",
    duration: "8:04",
  },
  {
    slug: "crossroads-deconstructed",
    title: "Crossroads (Deconstructed)",
    type: "single",
    accent: "verdigris",
    year: 2026,
    releaseDate: "July 31, 2026",
    duration: "8:31",
  },
  {
    slug: "haelll",
    title: "hælll",
    type: "single",
    accent: "amber",
    year: 2026,
    releaseDate: "June 30, 2026",
    duration: "2:42",
  },
  {
    slug: "jack-mourns",
    title: "Jack Mourns",
    type: "single",
    accent: "rose",
    cover: "/covers/cover_Jack_Mourns.jpeg",
    year: 2026,
    releaseDate: "October 31, 2026",
    duration: "5:02",
  },
  {
    slug: "jacks-massive-headache",
    title: "Jack's Massive Headache",
    type: "single",
    accent: "plum",
    year: 2026,
    releaseDate: "October 1, 2026",
    duration: "10:11",
  },
  {
    slug: "ldb-mmxxvi",
    title: "LDB MMXXVI",
    type: "single",
    accent: "indigo",
    year: 2026,
    releaseDate: "August 21, 2026",
    duration: "5:01",
  },
  {
    slug: "myth-of-black-raven-ruins",
    title: "Myth of Black Raven Ruins",
    type: "single",
    accent: "raven",
    cover: "/covers/cover_Myth_of_Black_Raven_Ruins.png",
    year: 2026,
    releaseDate: "May 1, 2026",
    duration: "5:31",
  },
  {
    slug: "nepeta",
    title: "Nepeta",
    type: "single",
    accent: "sky",
    cover: "/covers/cover_Nepeta.jpeg",
  },
  {
    slug: "recess-warped",
    title: "Recess (Warped)",
    type: "single",
    accent: "crimson",
    cover: "/covers/cover_Recess_warped.png",
    year: 2026,
    releaseDate: "March 20, 2026",
    duration: "3:44",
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
  cinder: "var(--accent-cinder)",
  moss: "var(--accent-moss)",
  verdigris: "var(--accent-verdigris)",
  amber: "var(--accent-amber)",
  plum: "var(--accent-plum)",
  indigo: "var(--accent-indigo)",
  crimson: "var(--accent-crimson)",
  sage: "var(--accent-sage)",
  copper: "var(--accent-copper)",
  rose: "var(--accent-rose)",
  sky: "var(--accent-sky)",
};

export function getRelease(slug: string) {
  return releases.find((release) => release.slug === slug);
}
