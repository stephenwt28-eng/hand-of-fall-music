export type ReleaseType = "album" | "ep" | "single";

export type Track = { title: string; duration?: string };

export type Release = {
  slug: string;
  title: string;
  type: ReleaseType;
  cover?: string;
  year?: number;
  releaseDate?: string;
  duration?: string;
  summary?: string;
  parts?: string[];
  tracks?: Track[];
  bonusTracks?: Track[];
  /** Apple Music URL — doubles as the source for the embedded player. */
  listenUrl?: string;
  /** Additional per-platform links (iHeartRadio, Qobuz, Deezer, etc). */
  links?: { label: string; url: string }[];
};

export const releases: Release[] = [
  {
    slug: "tainted-legacy",
    title: "Tainted Legacy (Redux)",
    type: "album",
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
    listenUrl: "https://music.apple.com/us/album/tainted-legacy-redux/1889531179",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/tainted-legacy-redux-390724133/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/tainted-legacy-redux-hand-of-fall/p9ch3qjyuvwon" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/950955271" },
    ],
  },
  {
    slug: "sepulchral",
    title: "Sepulchral",
    type: "album",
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
    listenUrl: "https://music.apple.com/us/album/sepulchral/1835712151",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/sepulchral-346589441/" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/810209011" },
    ],
  },
  {
    slug: "welcome-to-pumpkin-vale",
    title: "Welcome to Pumpkin Vale",
    type: "album",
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
    listenUrl: "https://music.apple.com/us/album/welcome-to-pumpkin-vale/6824105017",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/welcome-to-pumpkin-vale-440986800/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/welcome-to-pumpkin-vale-hand-of-fall/v0h1ve2n5h6ju" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1124353352" },
    ],
  },
  {
    slug: "dreams-of-winter-pt-i",
    title: "Dreams of Winter, pt. I",
    type: "ep",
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
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/dreams-of-winter-pt-i-364041189/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/dreams-of-winter-pt-i-hand-of-fall/l3mkljzj2orjk" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/867164482" },
    ],
  },
  {
    slug: "dreams-of-winter-pt-ii",
    title: "Dreams of Winter, pt. II",
    type: "ep",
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
    listenUrl: "https://music.apple.com/us/album/dreams-of-winter-pt-ii/1857458351",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/dreams-of-winter-pt-ii-364045218/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/dreams-of-winter-pt-ii-hand-of-fall/tstaeb6y40qi5" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/867180322" },
    ],
  },
  {
    slug: "dreams-of-winter-pt-iii",
    title: "Dreams of Winter, pt. III",
    type: "ep",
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
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/dreams-of-winter-pt-iii-368829428/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/dreams-of-winter-pt-iii-hand-of-fall/u3bf0roiuj7b7" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/882636582" },
    ],
  },
  {
    slug: "no-one-nowhere",
    title: "No One Nowhere",
    type: "ep",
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
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/no-one-nowhere-337386418/" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/782952681" },
    ],
  },
  {
    slug: "safe-up-there",
    title: "Safe Up There?",
    type: "ep",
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
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/safe-up-there-323164023/" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/740352031" },
    ],
  },
  {
    slug: "abandon-and-let-burn-all-those-conduits",
    title: "Abandon & Let Burn All Those Conduits",
    type: "single",
    cover: "/covers/cover_Abandon_and_Let_Burn_All_Those_Conduits.jpg",
    year: 2026,
    releaseDate: "October 31, 2026",
    duration: "8:17",
    listenUrl: "https://music.apple.com/us/album/abandon-and-let-burn-all-those-conduits/6801984078",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/abandon-let-burn-all-those-425137212/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/abandon-let-burn-all-those-conduits-hand-of-fall/dezzkuyhwefxp" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1055418782" },
    ],
  },
  {
    slug: "adhoc",
    title: "Adhoc",
    type: "single",
    cover: "/covers/cover_Adhoc.png",
    year: 2026,
    releaseDate: "February 13, 2026",
    duration: "5:00",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/adhoc-375616160/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/adhoc-hand-of-fall/u9du63vibtkcg" },
    ],
  },
  {
    slug: "carve",
    title: "Carve",
    type: "single",
    cover: "/covers/cover_Carve.png",
    year: 2026,
    releaseDate: "September 21, 2026",
    duration: "8:04",
    listenUrl: "https://music.apple.com/us/album/carve/6813737848",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/carve-433583409/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/carve-hand-of-fall/gvoie1ezh2byh" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1105248722" },
    ],
  },
  {
    slug: "crossroads-deconstructed",
    title: "Crossroads (Deconstructed)",
    type: "single",
    cover: "/covers/cover_Crossroads_Deconstructed.jpeg",
    year: 2026,
    releaseDate: "July 31, 2026",
    duration: "8:31",
    listenUrl: "https://music.apple.com/us/album/crossroads-deconstructed/6795713877",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/crossroads-deconstructed-420380158/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/crossroads-deconstructed-hand-of-fall/tzf298r0412gy" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1040546492" },
    ],
  },
  {
    slug: "haelll",
    title: "hælll",
    type: "single",
    cover: "/covers/cover_haelll.png",
    year: 2026,
    releaseDate: "June 30, 2026",
    duration: "2:42",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/halll-409175755/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/haelll-hand-of-fall/bg5cyhkzhwskn" },
    ],
  },
  {
    slug: "jack-mourns",
    title: "Jack Mourns",
    type: "single",
    cover: "/covers/cover_Jack_Mourns.jpeg",
    year: 2026,
    releaseDate: "October 31, 2026",
    duration: "5:02",
    listenUrl: "https://music.apple.com/us/album/jack-mourns/6828179525",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/jack-mourns-443704207/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/jack-mourns-hand-of-fall/mqb3paopr2rv8" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1133161471" },
    ],
  },
  {
    slug: "jacks-massive-headache",
    title: "Jack's Massive Headache",
    type: "single",
    cover: "/covers/cover_Jacks_Massive_Headache.png",
    year: 2026,
    releaseDate: "October 1, 2026",
    duration: "10:11",
    listenUrl: "https://music.apple.com/us/album/jacks-massive-headache/6816634912",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/jacks-massive-headache-435741438/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/jacks-massive-headache-hand-of-fall/koqzfmiu77h0c" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1107686232" },
    ],
  },
  {
    slug: "ldb-mmxxvi",
    title: "LDB MMXXVI",
    type: "single",
    cover: "/covers/cover_LDB_MMXXVI.png",
    year: 2026,
    releaseDate: "August 21, 2026",
    duration: "5:01",
    listenUrl: "https://music.apple.com/us/album/ldb-mmxxvi/6803337194",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/ldb-mmxxvi-426108172/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/ldb-mmxxvi-hand-of-fall/x4iououm6wzz8" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1058420882" },
    ],
  },
  {
    slug: "myth-of-black-raven-ruins",
    title: "Myth of Black Raven Ruins",
    type: "single",
    cover: "/covers/cover_Myth_of_Black_Raven_Ruins.png",
    year: 2026,
    releaseDate: "May 1, 2026",
    duration: "5:31",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/myth-of-black-raven-ruins-396654348/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/myth-of-black-raven-ruins-hand-of-fall/yd7mtfovowrhy" },
    ],
  },
  {
    slug: "nepeta",
    title: "Nepeta",
    type: "single",
    cover: "/covers/cover_Nepeta.jpeg",
    year: 2026,
    releaseDate: "November 17, 2026",
    duration: "5:01",
    listenUrl: "https://music.apple.com/us/album/nepeta-single/6835330070",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/nepeta-448183298/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/nepeta-hand-of-fall/ewnriw3iezt4n" },
      { label: "Deezer", url: "https://www.deezer.com/en/album/1147948381" },
    ],
  },
  {
    slug: "recess-warped",
    title: "Recess (Warped)",
    type: "single",
    cover: "/covers/cover_Recess_warped.png",
    year: 2026,
    releaseDate: "March 20, 2026",
    duration: "3:44",
    links: [
      { label: "iHeartRadio", url: "https://www.iheart.com/artist/hand-of-fall-46458599/albums/recess-warped-388573706/" },
      { label: "Qobuz", url: "https://www.qobuz.com/us-en/album/recess-warped-hand-of-fall/ifitodm3gs98j" },
    ],
  },
];

export const typeLabel: Record<ReleaseType, string> = {
  album: "Studio album",
  ep: "EP",
  single: "Single",
};

export function getRelease(slug: string) {
  return releases.find((release) => release.slug === slug);
}

function releaseTime(release: Release) {
  const time = release.releaseDate ? new Date(release.releaseDate).getTime() : NaN;
  return Number.isNaN(time) ? -Infinity : time;
}

export function getLatestRelease() {
  const now = Date.now();
  return [...releases]
    .filter((release) => release.cover && releaseTime(release) <= now)
    .sort((a, b) => releaseTime(b) - releaseTime(a))[0];
}

export function getLatestByType(type: ReleaseType, exclude?: string) {
  const now = Date.now();
  const candidates = releases.filter(
    (release) => release.type === type && release.slug !== exclude && releaseTime(release) <= now,
  );
  const withCover = candidates.filter((release) => release.cover);
  const pool = withCover.length ? withCover : candidates;
  return [...pool].sort((a, b) => releaseTime(b) - releaseTime(a))[0];
}
