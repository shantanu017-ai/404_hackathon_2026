/**
 * The letter is generated, not stored. Every path gets its own occupant, its
 * own reason and its own filing number — derived from the path itself, so the
 * same broken URL always produces the same letter, on the server and in the
 * browser alike.
 *
 * All clauses are hand-written. There is no lorem ipsum and no random noise:
 * a visitor who tries three broken URLs should be able to tell they are three
 * different rooms in the same building.
 */

export type Letter = {
  path: string;
  occupant: string;
  movedIn: number;
  years: number;
  stopped: number;
  aimed: string;
  reason: string;
  receipt: string;
};

const FIRST = [
  "Ada", "Ivo", "Nell", "Rui", "Mireille", "Tomasz", "Saoirse", "Bram",
  "Yusuf", "Kesh", "Ondine", "Hallgrim", "Neve", "Ansel", "Ottoline", "Rafa",
  "Sitara", "Emeka", "Lior", "Wren", "Marguerite", "Pavel", "Ines", "Tobiah",
];

const LAST = [
  "Barreau", "Okonkwo", "Lindqvist", "Haddad", "Moreau", "Vasquez", "Bekele",
  "Nakashima", "Duarte", "Wexford", "Almeida", "Petrov", "Quill", "Ferreira",
  "Achterberg", "Sandoval", "Kovac", "Mbeki", "Rasmussen", "Iyer", "Lefevre",
  "Ostrowski", "Bianchi", "Serrano",
];

const REASONS = [
  "The surveyor wrote \u201csee annex\u201d, and the annex was never drawn.",
  "It was pencilled in, then rubbed out, and nobody redrew it.",
  "The plan called for a corridor. The corridor called it a day.",
  "A wall was promised. The promise was filed. The wall was not.",
  "It was built in 1974 and quietly unbuilt in 1975.",
  "Your room exists in the lease and nowhere else.",
  "The door was ordered. The door is still on order.",
  "Someone measured twice and cut the room entirely.",
  "It was left off the blueprints to save ink.",
  "The floor plan has a crease exactly where your room should be.",
  "It was reserved for a tenant who never arrived and never cancelled.",
  "The builders were paid to stop one door short.",
  "The inventory lists it as \u201cone (1) room, borrowed\u201d.",
  "The architect's margin note reads: skip, we'll come back.",
  "It was drawn in pencil on a wet afternoon.",
  "The room was demolished before it was ever finished.",
];

const GENERIC_AIMS = [
  "a window that faced something",
  "a door with my name on it",
  "a room with a view of the courtyard",
  "a quiet corner and a chair",
  "somewhere to leave my coat",
  "a floor that didn't creak",
  "a place to keep the letters",
  "a way in",
  "a light I could turn off myself",
  "an address I could write on an envelope",
];

const AIMS: Record<string, string[]> = {
  weather: [
    "the lunar forecast",
    "a tide table for a sea that isn't here",
    "tomorrow's sky, filed in advance",
    "rain that never arrived",
  ],
  menu: [
    "a wine list",
    "the dessert menu",
    "a table for two on a night that never opened",
    "the soup of the day, in writing",
  ],
  team: ["a colleague who existed", "my own chair", "a desk with my name on it"],
  jobs: ["a job description that was true", "my own chair", "a start date"],
  careers: ["a colleague who existed", "an offer in writing"],
  journal: ["an entry I never wrote", "the last post", "page four"],
  blog: ["an entry I never wrote", "one post that survived"],
  log: ["the last entry", "a shift I don't remember"],
  docs: ["documentation for a door", "the manual", "a working example"],
  api: ["a working example", "an endpoint that answers", "the schema"],
  shop: ["something in stock", "a price that stayed put"],
  cart: ["something I meant to buy", "a receipt"],
  admin: ["a way in", "the settings I saved", "my own key"],
  login: ["a way in", "my own key", "the password I wrote down"],
  account: ["the settings I saved", "a name that was mine"],
  contact: ["a person", "an answer", "the complaints book"],
  support: ["an answer", "someone on the other end"],
  press: ["a statement", "the photographs", "my fifteen minutes"],
  gallery: ["the pictures", "one good frame"],
  events: ["a date that held", "the invitation"],
  music: ["the recording", "one last song"],
  video: ["the footage", "the reel"],
  legal: ["the fine print", "a clause in my favour"],
  download: ["the file", "the attachment"],
  files: ["the file", "the attachment"],
  search: ["the thing I was looking for", "results"],
};

function hash(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function sequence(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(list: T[], next: () => number): T {
  return list[Math.floor(next() * list.length) % list.length];
}

/** Decode, trim and cap a typed path so it can be displayed and hashed safely. */
export function safePath(raw: string): string {
  let path = raw;
  try {
    path = decodeURIComponent(raw);
  } catch {
    // leave the raw value; it is untrusted but React escapes it
  }
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  if (path.length > 96) path = `${path.slice(0, 95)}\u2026`;
  return path || "/";
}

export function composeLetter(rawPath: string): Letter {
  const path = safePath(rawPath);
  const seed = hash(path);
  const next = sequence(seed);

  const occupant = `${pick(FIRST, next)} ${pick(LAST, next)}`;
  const movedIn = 1954 + Math.floor(next() * 34);
  const years = 2026 - movedIn;
  const stopped = Math.min(2024, movedIn + Math.floor(years * 0.62));

  const segment = path.split("/").filter(Boolean)[0]?.toLowerCase() ?? "";
  const aimed = AIMS[segment]
    ? pick(AIMS[segment], next)
    : pick(GENERIC_AIMS, next);
  const reason = pick(REASONS, next);

  const receipt = `000404-${100 + (hash(`${path}:receipt`) % 900)}`;

  return { path, occupant, movedIn, years, stopped, aimed, reason, receipt };
}