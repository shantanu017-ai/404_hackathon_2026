export type Ledger = { visits: number; lastPath: string | null; lastAt: number };

const KEY = "bml.ledger.v1";
const EMPTY: Ledger = { visits: 0, lastPath: null, lastAt: 0 };

export function readLedger(): Ledger {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Ledger>;
    return {
      visits: Number(parsed.visits) || 0,
      lastPath: typeof parsed.lastPath === "string" ? parsed.lastPath : null,
      lastAt: Number(parsed.lastAt) || 0,
    };
  } catch {
    return EMPTY;
  }
}

/** Counts a miss in this browser. Repeat calls within two seconds are one visit. */
export function recordVisit(path: string): Ledger {
  const current = readLedger();
  const now = Date.now();
  const duplicate = current.lastPath === path && now - current.lastAt < 2000;
  const next: Ledger = {
    visits: duplicate ? Math.max(current.visits, 1) : current.visits + 1,
    lastPath: path,
    lastAt: now,
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // private mode or a full quota: the count simply stays where it was
  }
  return next;
}