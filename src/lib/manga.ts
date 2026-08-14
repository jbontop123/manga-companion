export type Chapter = {
  number: number;
  title: string;
  date: string;
  read: boolean;
  scanlator: string;
};

export type Manga = {
  id: string;
  title: string;
  author: string;
  source: string;
  status: "Ongoing" | "Completed" | "Hiatus";
  genres: string[];
  description: string;
  unread: number;
  downloaded: number;
  hue: number;
  chapters: Chapter[];
  categories: string[];
};

function makeChapters(count: number, read: number, scanlator: string): Chapter[] {
  return Array.from({ length: count }, (_, i) => {
    const n = count - i;
    return {
      number: n,
      title: `Chapter ${n}`,
      date: `${((i * 3) % 28) + 1} Aug 2026`,
      read: n <= count - read,
      scanlator,
    };
  });
}

export const MANGA: Manga[] = [
  {
    id: "crimson-blade",
    title: "Crimson Blade Chronicles",
    author: "Ryo Sasaki",
    source: "MangaDex",
    status: "Ongoing",
    genres: ["Action", "Adventure", "Supernatural"],
    description:
      "A wandering swordsman bound to a cursed blade travels a fractured empire, trading years of his life for every strike he lands.",
    unread: 4,
    downloaded: 12,
    hue: 8,
    chapters: makeChapters(128, 4, "Blade Scans"),
    categories: ["Reading"],
  },
  {
    id: "quiet-orbit",
    title: "Quiet Orbit",
    author: "Mika Tanabe",
    source: "MangaPlus",
    status: "Ongoing",
    genres: ["Sci-Fi", "Slice of Life", "Romance"],
    description:
      "Two station technicians keep a decaying orbital habitat alive, one repair and one confession at a time.",
    unread: 0,
    downloaded: 3,
    hue: 220,
    chapters: makeChapters(64, 0, "Orbit Group"),
    categories: ["Reading"],
  },
  {
    id: "hollow-choir",
    title: "Hollow Choir",
    author: "Kenji Arata",
    source: "MangaDex",
    status: "Hiatus",
    genres: ["Horror", "Mystery", "Psychological"],
    description:
      "In a town where everyone sings the same hymn at dusk, a deaf girl is the only one who notices the words are changing.",
    unread: 12,
    downloaded: 0,
    hue: 285,
    chapters: makeChapters(41, 12, "Choir TL"),
    categories: ["Plan to Read"],
  },
  {
    id: "iron-garden",
    title: "The Iron Garden",
    author: "Hana Kurosawa",
    source: "Bato.to",
    status: "Completed",
    genres: ["Fantasy", "Drama"],
    description:
      "A gardener of living machines must decide whether to let her greatest creation rust in peace.",
    unread: 0,
    downloaded: 88,
    hue: 150,
    chapters: makeChapters(88, 0, "Garden Works"),
    categories: ["Completed"],
  },
  {
    id: "noodle-nights",
    title: "Noodle Nights",
    author: "Sora Ueda",
    source: "MangaPlus",
    status: "Ongoing",
    genres: ["Comedy", "Food", "Slice of Life"],
    description:
      "A midnight ramen stall collects the city's insomniacs, each bowl a story served hot.",
    unread: 2,
    downloaded: 5,
    hue: 35,
    chapters: makeChapters(52, 2, "Late Shift"),
    categories: ["Reading"],
  },
  {
    id: "tide-caller",
    title: "Tide Caller",
    author: "Rin Ogawa",
    source: "MangaDex",
    status: "Ongoing",
    genres: ["Adventure", "Fantasy"],
    description:
      "The last girl who can speak to the sea is drafted into a war fought entirely on water.",
    unread: 7,
    downloaded: 0,
    hue: 195,
    chapters: makeChapters(73, 7, "Deepwater"),
    categories: ["Plan to Read"],
  },
  {
    id: "paper-samurai",
    title: "Paper Samurai",
    author: "Daichi Mori",
    source: "Bato.to",
    status: "Ongoing",
    genres: ["Action", "Historical"],
    description:
      "A calligrapher folds his enemies into origami and his regrets into letters he never sends.",
    unread: 1,
    downloaded: 21,
    hue: 320,
    chapters: makeChapters(96, 1, "Inkline"),
    categories: ["Reading"],
  },
  {
    id: "glass-athlete",
    title: "Glass Athlete",
    author: "Yui Nakamura",
    source: "MangaPlus",
    status: "Ongoing",
    genres: ["Sports", "Drama"],
    description:
      "A sprinter with brittle bones chases a record that might break her before she reaches it.",
    unread: 3,
    downloaded: 0,
    hue: 95,
    chapters: makeChapters(37, 3, "Track Team"),
    categories: ["Plan to Read"],
  },
];

export function getManga(id: string) {
  return MANGA.find((m) => m.id === id);
}

export const UPDATES = MANGA.filter((m) => m.unread > 0).flatMap((m) =>
  m.chapters
    .filter((c) => !c.read)
    .slice(0, 3)
    .map((c) => ({ manga: m, chapter: c })),
);

export const HISTORY = MANGA.flatMap((m) =>
  m.chapters
    .filter((c) => c.read)
    .slice(0, 1)
    .map((c) => ({ manga: m, chapter: c, readAt: `${8 + m.hue % 6}:0${m.hue % 6} PM` })),
);

export const BROWSE_SOURCES = [
  { name: "MangaDex", lang: "EN", hue: 20 },
  { name: "MangaPlus", lang: "EN", hue: 210 },
  { name: "Bato.to", lang: "EN", hue: 140 },
  { name: "Comick", lang: "EN", hue: 275 },
  { name: "Weeb Central", lang: "EN", hue: 330 },
];