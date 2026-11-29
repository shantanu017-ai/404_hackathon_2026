export type Room = {
  num: string;
  name: string;
  href: string;
  blurb: string;
  tokens: string[];
};

/**
 * Room 04 is deliberately absent: it was struck from the plan in 1987.
 * The number gaps are the clue, not a typo.
 */
export const ROOMS: Room[] = [
  {
    num: "01",
    name: "Counter",
    href: "/",
    blurb: "Where someone looks up and helps you.",
    tokens: ["home", "counter", "front", "index", "start", "main", "welcome"],
  },
  {
    num: "02",
    name: "Registry",
    href: "/registry",
    blurb: "Every room in the building, and who holds the key.",
    tokens: [
      "registry",
      "rooms",
      "room",
      "directory",
      "departments",
      "department",
      "section",
      "sections",
      "map",
      "menu",
      "about",
      "team",
    ],
  },
  {
    num: "03",
    name: "Archive",
    href: "/archive",
    blurb: "Letters already filed, and what became of them.",
    tokens: [
      "archive",
      "archives",
      "letters",
      "letter",
      "old",
      "past",
      "history",
      "files",
      "blog",
      "log",
      "logs",
      "posts",
    ],
  },
  {
    num: "05",
    name: "Letterbox",
    href: "/letterbox",
    blurb: "Leave a note for whoever gets lost here next.",
    tokens: [
      "letterbox",
      "notes",
      "note",
      "guestbook",
      "guest",
      "leave",
      "message",
      "contact",
      "mail",
      "write",
    ],
  },
];

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const rows = a.length + 1;
  const cols = b.length + 1;
  let prev = Array.from({ length: cols }, (_, i) => i);

  for (let i = 1; i < rows; i++) {
    const next = [i];
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      next[j] = Math.min(prev[j] + 1, next[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = next;
  }

  return prev[cols - 1];
}

export type Suggestion = {
  room: Room;
  how: "token" | "near";
};

/**
 * Best-effort guess at which room the visitor meant.
 * Returns null rather than pretending when there is no plausible match.
 */
export function suggestRoute(pathname: string | null): Suggestion | null {
  if (!pathname) return null;

  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    /* keep the raw path if it is not valid percent-encoding */
  }

  const segments = decoded
    .toLowerCase()
    .split(/[/?#._-]+/)
    .map((s) => s.replace(/[^a-z0-9]/g, ""))
    .filter((s) => s.length > 1);

  if (segments.length === 0) return null;

  const ordered = [...segments].reverse();

  for (const segment of ordered) {
    for (const room of ROOMS) {
      if (room.tokens.includes(segment)) {
        return { room, how: "token" };
      }
    }
  }

  for (const segment of ordered) {
    if (segment.length < 4) continue;
    for (const room of ROOMS) {
      for (const token of room.tokens) {
        if (token.length >= 4 && levenshtein(segment, token) <= 2) {
          return { room, how: "near" };
        }
      }
    }
  }

  return null;
}