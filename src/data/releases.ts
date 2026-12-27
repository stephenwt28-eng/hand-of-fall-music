export type ReleaseType = "album" | "ep" | "single";

export type Track = {
  title: string;
  duration?: string;
  /** Apple Music track ID — combine with the release's listenUrl + "?i=" for a direct link to this song. */
  appleTrackId?: number;
  /** Apple-hosted 30-second preview clip, safe to play directly in an <audio> element. */
  previewUrl?: string;
};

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
  /** For singles: same purpose as Track.appleTrackId, since a single has no nested tracks array. */
  appleTrackId?: number;
  /** For singles: same purpose as Track.previewUrl. */
  previewUrl?: string;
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
      { title: "Awake in Darkness", duration: "4:00", appleTrackId: 1889531181, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/58/de/1a/58de1aef-9f8a-ce2a-f594-c77729376234/mzaf_12429427982655143649.plus.aac.p.m4a" },
      { title: "Nobody Wants To Be Here", duration: "5:50", appleTrackId: 1889531183, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/da/cd/a8dacd84-3b8a-3684-7737-2f293dab7590/mzaf_16785891803086528184.plus.aac.p.m4a" },
      { title: "Relic", duration: "7:55", appleTrackId: 1889531185, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/f0/1e/05f01e06-877f-98e4-a0a5-ae5cbcad74a4/mzaf_18282069482598656841.plus.aac.p.m4a" },
      { title: "Ingrates", duration: "6:13", appleTrackId: 1889531186, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/2f/59/032f59c1-b057-4033-2471-44ee8309b517/mzaf_2346804579001198860.plus.aac.p.m4a" },
      { title: "Robbed Innocence", duration: "6:29", appleTrackId: 1889531187, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/c2/80/c3c28020-da70-86c1-aeb9-ccb61641b136/mzaf_12519652972545521971.plus.aac.p.m4a" },
      { title: "Tainted Legacy", duration: "7:00", appleTrackId: 1889531188, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/0d/9b/3a0d9b2e-26a9-014d-b568-42c76edbce9b/mzaf_11353699170018789828.plus.aac.p.m4a" },
      { title: "Escapade", duration: "5:46", appleTrackId: 1889531189, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b8/62/3b/b8623b0b-c365-66dc-df99-3f486741d1ff/mzaf_15490840815559323950.plus.aac.p.m4a" },
      { title: "Wounds", duration: "7:49", appleTrackId: 1889531190, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/16/8d/36168da0-7176-3d67-193d-bfedd33ff145/mzaf_17627106668485587891.plus.aac.p.m4a" },
      { title: "Starve", duration: "8:18", appleTrackId: 1889531192, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/74/c1/6f74c10e-ed22-fa51-d622-43dc4f00b12a/mzaf_4733644646192491086.plus.aac.p.m4a" },
      { title: "Celebration of Nothing", duration: "6:15", appleTrackId: 1889531195, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f6/73/27/f67327ce-50f8-4c5f-9e50-d36678dde113/mzaf_7010161113929262485.plus.aac.p.m4a" },
      { title: "Rot", duration: "3:04", appleTrackId: 1889531197, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ad/30/c3/ad30c3d3-17dd-79eb-b9e7-b03bb88ae27e/mzaf_15989150305219546764.plus.aac.p.m4a" },
      { title: "(B)ode", duration: "15:31", appleTrackId: 1889531198, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/6a/aa/206aaa28-e1bd-3c3a-b257-4fb2c7fa847a/mzaf_2469559672862525025.plus.aac.p.m4a" },
    ],
    bonusTracks: [
      { title: "Dark Days", duration: "3:15", appleTrackId: 1889531199, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a8/e9/84/a8e984c4-4171-026f-9f1e-2e8a1e4ff6bc/mzaf_16541756900383135856.plus.aac.p.m4a" },
      { title: "Mulch", duration: "6:46", appleTrackId: 1889531200, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/34/63/82346316-f9b6-8dce-24fe-f3d6c84380b1/mzaf_3613453011540060067.plus.aac.p.m4a" },
      { title: "Descent", duration: "3:12", appleTrackId: 1889531201, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/33/86/ba/3386ba22-b7ed-6375-a319-a11fd1dcf233/mzaf_10724583655131779468.plus.aac.p.m4a" },
      { title: "Red Feel", duration: "5:05", appleTrackId: 1889531202, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/82/9f/6c829f41-ecde-abab-61ab-9b4d66c49925/mzaf_7463687916975649025.plus.aac.p.m4a" },
      { title: "Disaster", duration: "8:01", appleTrackId: 1889531203, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/89/fc/a589fcd1-29f4-9788-d12b-3b28e63dfa09/mzaf_9319177408577738696.plus.aac.p.m4a" },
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
      { title: "When That Moon Is Full", duration: "4:45", appleTrackId: 1835712152, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/24/ea/d724eaf5-e513-0704-0acb-c58cdca39b4d/mzaf_6556344143645203100.plus.aac.p.m4a" },
      { title: "Jacks & Wolves", duration: "6:25", appleTrackId: 1835712153, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/f2/e5/b6f2e5cb-379a-5200-d1a5-36fa368bc73b/mzaf_11515184241979704570.plus.aac.p.m4a" },
      { title: "Domum", duration: "6:49", appleTrackId: 1835712154, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/13/0d/b4/130db46c-a12f-eedd-9ff5-4384cd4c4658/mzaf_13461459774100538985.plus.aac.p.m4a" },
      { title: "Memorybank", duration: "6:25", appleTrackId: 1835712155, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/46/d5/d3/46d5d31a-997f-923c-1635-ed13100dc9d1/mzaf_8072391897334719650.plus.aac.p.m4a" },
      { title: "Glare of the Hunter's Moon", duration: "5:30", appleTrackId: 1835712156, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6d/24/b5/6d24b54a-bc54-4b1f-cd2d-2fb0f954e574/mzaf_4191419223993203537.plus.aac.p.m4a" },
      { title: "Cobwebs", duration: "6:04", appleTrackId: 1835712157, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e6/70/6f/e6706fd5-0c4d-ea07-9928-7b96ef8009c9/mzaf_2054841224836736639.plus.aac.p.m4a" },
      { title: "Lost", duration: "5:27", appleTrackId: 1835712158, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4e/f7/bf/4ef7bfeb-4759-ad4d-d04e-1103c1c72968/mzaf_10062719481333598451.plus.aac.p.m4a" },
      { title: "Crossroads", duration: "8:31", appleTrackId: 1835712159, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/f6/0d/b2f60d2b-074c-4b61-5e28-2ba84bc3034f/mzaf_14663777016007130192.plus.aac.p.m4a" },
      { title: "Tfiitl", duration: "6:59", appleTrackId: 1835712160, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/50/d9/6b/50d96b8a-4e87-dce4-16f1-100d97bfeb87/mzaf_2640696017106901672.plus.aac.p.m4a" },
      { title: "Dread", duration: "4:24", appleTrackId: 1835712161, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/20/ac/5d/20ac5d8d-6ae0-2085-552c-6d546b7b2f96/mzaf_5232717570090618304.plus.aac.p.m4a" },
      { title: "Sepulchral", duration: "17:15", appleTrackId: 1835712252, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e6/3d/98/e63d985d-6ca5-e893-b6cd-008ede1cf238/mzaf_9423516572021010686.plus.aac.p.m4a" },
      { title: "A Blessing & A Curse", duration: "11:18", appleTrackId: 1835712253, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/44/d5/6844d51f-dd80-4ed8-ba44-20c92cfbf25d/mzaf_499599440872284993.plus.aac.p.m4a" },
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
      { title: "Pumpkin Vale", duration: "6:21", appleTrackId: 6824105018, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/75/04/66/750466a7-40ae-eb4f-eab5-117247228c5e/mzaf_5150438892424446701.plus.aac.p.m4a" },
      { title: "Carve", duration: "8:04", appleTrackId: 6824105019, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a7/8a/d8/a78ad879-f982-c2f5-6419-07dc51653941/mzaf_17674436797588648569.plus.aac.p.m4a" },
      { title: "Manor", duration: "9:08", appleTrackId: 6824105020, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b8/c4/5e/b8c45e5c-288b-03be-89dd-b5fac015569a/mzaf_5189599756666208180.plus.aac.p.m4a" },
      { title: "Liars at the Altar", duration: "5:33", appleTrackId: 6824105021, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/ad/00/0aad0024-4253-8c90-50d0-5f468bfc0185/mzaf_165293474259518835.plus.aac.p.m4a" },
      { title: "Sleep Paralysis Demons", duration: "3:52", appleTrackId: 6824105022, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2b/96/53/2b965318-c912-6ea5-dba4-388a97f29b13/mzaf_16270383326667111992.plus.aac.p.m4a" },
      { title: "LDB MMXXVI", duration: "5:01", appleTrackId: 6824105023, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/ab/79/adab797e-9506-6670-95ed-100657924540/mzaf_5208546038663626432.plus.aac.p.m4a" },
      { title: "Orange Metal", duration: "6:04", appleTrackId: 6824105024, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/35/0d/45/350d4555-2c21-62ae-b046-6f22ef160a3d/mzaf_17635109865557038699.plus.aac.p.m4a" },
      { title: "Jack's Massive Headache", duration: "10:11", appleTrackId: 6824105025, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/c0/18/70c018f8-fe30-d1ae-ed9a-a9c39e917948/mzaf_17242138290768940021.plus.aac.p.m4a" },
      { title: "Inquisitors", duration: "4:45", appleTrackId: 6824105026, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9a/db/21/9adb2176-2d8f-9f76-03b7-f2c0e331c2f6/mzaf_9063705933085988026.plus.aac.p.m4a" },
      { title: "It All Burns", duration: "17:31", appleTrackId: 6824105027, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c9/12/9f/c9129ffa-b84f-e07f-b450-8a602db6e17d/mzaf_7919403437392322144.plus.aac.p.m4a" },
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
      { title: "First Snow", duration: "3:49", appleTrackId: 1857454416, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8d/49/bd/8d49bdba-d15a-9c08-18df-44950ba4461e/mzaf_12734470881419898087.plus.aac.p.m4a" },
      { title: "Serenity Bowl", duration: "4:17", appleTrackId: 1857454417, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4e/7f/d5/4e7fd519-99d2-fa11-9d82-f39565256665/mzaf_14894585018433601775.plus.aac.p.m4a" },
      { title: "Flashes", duration: "4:43", appleTrackId: 1857454418, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9e/8e/14/9e8e1447-58d8-3f0b-8154-f58db9c42527/mzaf_11724647014490381170.plus.aac.p.m4a" },
      { title: "Reverence", duration: "3:41", appleTrackId: 1857454419, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9b/d6/d7/9bd6d73b-94ce-7396-0527-2d4fe3f985d2/mzaf_12981085551624857222.plus.aac.p.m4a" },
      { title: "No Wish To Leave", duration: "5:19", appleTrackId: 1857454420, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7c/8b/22/7c8b2247-e91c-13ee-9989-37fe0c3c4ec9/mzaf_17735645041585206453.plus.aac.p.m4a" },
      { title: "One More Free Fall", duration: "7:20", appleTrackId: 1857454421, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/da/10/af/da10af79-b310-d11a-8009-5441abc3c04b/mzaf_5002795701006655352.plus.aac.p.m4a" },
    ],
    listenUrl: "https://music.apple.com/us/album/dreams-of-winter-pt-i-ep/1857454415",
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
      { title: "Buckwild", duration: "4:31", appleTrackId: 1857458352, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6b/4a/a5/6b4aa5c5-33d5-f2e0-5f2b-0de81f6f15d5/mzaf_18127193591144511464.plus.aac.p.m4a" },
      { title: "Pawprints", duration: "4:26", appleTrackId: 1857458353, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/d6/95/02d69565-36ac-7134-d473-8e4a30d3a005/mzaf_3534587424005670930.plus.aac.p.m4a" },
      { title: "Cabin Fever", duration: "4:14", appleTrackId: 1857458354, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/49/40/37/49403768-d7d5-7a8d-76f1-d089f85c78f4/mzaf_8994067441212035787.plus.aac.p.m4a" },
      { title: "Scale & Shed", duration: "4:20", appleTrackId: 1857458355, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/59/ba/40/59ba40a9-3367-e45a-ee10-dbcac3e35f8b/mzaf_4743028075798892850.plus.aac.p.m4a" },
      { title: "Blizzard", duration: "4:04", appleTrackId: 1857458356, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/59/06/63/5906636c-e920-b48c-ec49-7272ad769086/mzaf_11920490895247859815.plus.aac.p.m4a" },
      { title: "Coldheart", duration: "9:00", appleTrackId: 1857458357, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/25/84/c2/2584c2ce-9449-1063-27d5-7a347a87cb98/mzaf_8859508531312532221.plus.aac.p.m4a" },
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
      { title: "Christmas at Gma's", duration: "4:37", appleTrackId: 1863437945, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b2/b3/2e/b2b32e3c-87a0-2e92-a95d-442d5ee88b49/mzaf_14126761217085911173.plus.aac.p.m4a" },
      { title: "Where the Colors Emanate", duration: "6:06", appleTrackId: 1863437946, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f1/b4/b4/f1b4b4a4-9776-3ca3-d7c5-565d7ae7c14e/mzaf_13520206542665867011.plus.aac.p.m4a" },
      { title: "Belle Ave", duration: "4:41", appleTrackId: 1863437947, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/10/93/8a/10938a91-aa9c-12c4-d0ab-dde06c7e9c16/mzaf_7127090634928456960.plus.aac.p.m4a" },
      { title: "Ornaments of Renewal", duration: "4:11", appleTrackId: 1863437948, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/12/fa/c6/12fac60b-8938-b83c-f308-4716f63d5a53/mzaf_14668162422747320583.plus.aac.p.m4a" },
      { title: "Reason for the Season", duration: "8:44", appleTrackId: 1863437951, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/c6/b9/82c6b988-0f6b-29b1-09d0-36526b395d56/mzaf_7190641049129254193.plus.aac.p.m4a" },
    ],
    listenUrl: "https://music.apple.com/us/album/dreams-of-winter-pt-iii-ep/1863437695",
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
      { title: "Indigo", duration: "4:44", appleTrackId: 1824858855, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/ca/76/c3ca765e-9e0a-8a4f-fca3-f1162276a4b6/mzaf_18282864620551727642.plus.aac.p.m4a" },
      { title: "Cascade", duration: "3:31", appleTrackId: 1824858856, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/b8/86/fdb88626-b34b-ba2e-093e-ad82a732a8b1/mzaf_16927927133445755233.plus.aac.p.m4a" },
      { title: "Tires", duration: "4:37", appleTrackId: 1824858857, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/02/38/84/0238842a-3156-d30e-010d-ad75c2312a81/mzaf_1498279774750906132.plus.aac.p.m4a" },
      { title: "Soare", duration: "4:12", appleTrackId: 1824858858, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/42/16/05/42160565-dfa3-d6b6-149f-5a0da3f6d111/mzaf_11822947955974335694.plus.aac.p.m4a" },
      { title: "Mirror Water", duration: "4:26", appleTrackId: 1824858859, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/97/5e/59/975e59bc-358d-f7c0-8d5c-48a362039ce4/mzaf_12847736634946041429.plus.aac.p.m4a" },
      { title: "Rampage", duration: "3:45", appleTrackId: 1824858860, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/37/73/a8/3773a88c-0cdc-6688-3873-7a7337d25469/mzaf_2876361163415139146.plus.aac.p.m4a" },
    ],
    listenUrl: "https://music.apple.com/us/album/no-one-nowhere-ep/1824858854",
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
      { title: "Is It Safe Up There?", duration: "5:36", appleTrackId: 1807691807, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/ba/8d/0fba8d1b-1260-e816-0384-78f55ee3fcab/mzaf_5645385421681136587.plus.aac.p.m4a" },
      { title: "Dolent No More", duration: "4:21", appleTrackId: 1807691808, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cb/12/fb/cb12fb49-a22b-00ee-db41-ac6ae8a72735/mzaf_11586418798783706635.plus.aac.p.m4a" },
      { title: "Recess", duration: "4:03", appleTrackId: 1807691809, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ca/e6/a3/cae6a344-3c40-03f5-19bf-ca42280fc605/mzaf_4811876327657201652.plus.aac.p.m4a" },
      { title: "Gone But Not Forgotten", duration: "3:54", appleTrackId: 1807691900, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/2f/9d/722f9d62-5f07-9351-1b5c-5e1673b3ae29/mzaf_7752575912057422557.plus.aac.p.m4a" },
      { title: "Caught In Two Minds", duration: "4:11", appleTrackId: 1807691901, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5f/2e/a8/5f2ea826-2c1b-9322-4bb3-4dac35d71c20/mzaf_16802074798450968494.plus.aac.p.m4a" },
      { title: "For the Greatest Moments", duration: "6:47", appleTrackId: 1807691902, previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/60/19/22/60192226-5bed-011c-3ca8-3ab866bd00c8/mzaf_6010212853856347052.plus.aac.p.m4a" },
    ],
    listenUrl: "https://music.apple.com/us/album/safe-up-there-ep/1807691806",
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
    appleTrackId: 6801984079,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/ea/31/d1ea31d3-cc7f-e374-42a0-91dd12c5e567/mzaf_3834024294175570096.plus.aac.p.m4a",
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
    listenUrl: "https://music.apple.com/us/album/adhoc-single/1871758554",
    appleTrackId: 1871758556,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/04/73/82/04738283-685f-359c-4c1b-b0dbedc79f22/mzaf_16328553807320327280.plus.aac.p.m4a",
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
    appleTrackId: 6813737849,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0e/55/77/0e557740-d76e-8bc1-681b-a9acaa1d78eb/mzaf_17007965961158168821.plus.aac.p.m4a",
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
    appleTrackId: 6795713878,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/49/b3/1f/49b31ff5-700b-b8cd-3884-4b3d830f9150/mzaf_2377857167212815609.plus.aac.p.m4a",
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
    listenUrl: "https://music.apple.com/us/album/h%C3%A6lll-single/6780858679",
    appleTrackId: 6780858680,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/95/f9/aa/95f9aa4c-6e5e-d60f-29a9-d11d98379bd5/mzaf_8005417368835316692.plus.aac.p.m4a",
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
    appleTrackId: 6828179526,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9e/41/c2/9e41c21e-0b00-8c48-353c-a715e7a58482/mzaf_12982442879158650262.plus.aac.p.m4a",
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
    appleTrackId: 6816634913,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f6/7d/89/f67d89e4-f8a9-02bd-95a2-eea7d31e556a/mzaf_17476897679547300016.plus.aac.p.m4a",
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
    appleTrackId: 6803337195,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/88/ca/65/88ca6503-7fe9-8402-9a34-5a35ca838c0e/mzaf_15031037117499210985.plus.aac.p.m4a",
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
    listenUrl: "https://music.apple.com/us/album/myth-of-black-raven-ruins-single/1895465466",
    appleTrackId: 6763736103,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fc/4d/a3/fc4da3b2-0286-b801-57ef-40352d6b0d80/mzaf_11308732046658775370.plus.aac.p.m4a",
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
    appleTrackId: 6835330071,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/b5/6b/55b56b25-a5e3-c4be-8ce0-98976d2fbb0c/mzaf_9338051361138640306.plus.aac.p.m4a",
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
    listenUrl: "https://music.apple.com/us/album/recess-warped-single/1886890708",
    appleTrackId: 1886890709,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6b/12/30/6b12304c-c9f1-0459-ad4d-42570777d8a0/mzaf_2223747775592680069.plus.aac.p.m4a",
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

type ReleaseWithCover = Release & { cover: string };

function hasCover(release: Release): release is ReleaseWithCover {
  return Boolean(release.cover);
}

export function getLatestRelease() {
  const now = Date.now();
  return [...releases]
    .filter((release) => releaseTime(release) <= now)
    .filter(hasCover)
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
