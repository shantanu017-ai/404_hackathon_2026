import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { SEED_NOTES } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Archive",
  description: "Letters already filed, and what became of them.",
};

const CASES = [
  {
    address: "/weather/moon",
    held: "11 letters · 1988–1994",
    note: "The moon was never built here. The writer eventually agreed to stop.",
  },
  {
    address: "/menu/wine-list",
    held: "4 letters · 1991",
    note: "Every letter asked for a wine list. The bureau sent a map instead.",
  },
  {
    address: "/team/camille",
    held: "2 letters · 2003",
    note: "Camille worked here for a week. She never had a room either.",
  },
  {
    address: "/journal/1993",
    held: "1 letter · 1993",
    note: "The letter apologised for a page it had not yet written.",
  },
];

export default function ArchivePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1320px] px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <p className="eyebrow">Room 03 · the archive</p>
        <h1 className="mt-5 max-w-[20ch] font-display text-[42px] leading-[1.02] tracking-[-0.025em] sm:text-[60px]">
          Letters already filed.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-ink-soft">
          Addresses that were never built, and the people who kept writing to
          them anyway. Four files are shown. The rest are still in the drawers,
          which no longer open.
        </p>

        <h2 className="mt-12 eyebrow">Case files</h2>
        <ul className="mt-4 border-t border-ink/15">
          {CASES.map((item) => (
            <li
              key={item.address}
              className="grid grid-cols-1 gap-2 border-b border-ink/15 py-5 md:grid-cols-[260px_180px_1fr] md:items-baseline md:gap-6"
            >
              <span className="break-all font-display text-[19px] text-strawberry">
                {item.address}
              </span>
              <span className="text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                {item.held}
              </span>
              <span className="text-[13.5px] leading-relaxed text-ink-soft">
                {item.note}
              </span>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 eyebrow">Notes left at the counter</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SEED_NOTES.map((note) => (
            <li key={note.id} className="paper-grain border border-ink/15 bg-[#fbf6ec] p-4">
              <p className="font-hand text-[20px] leading-[1.5] text-strawberry">
                {note.text}
              </p>
              <p className="mt-3 flex items-baseline justify-between gap-3 text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                <span className="truncate">{note.name}</span>
                <time dateTime={note.date}>{note.date}</time>
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[13px] text-ink-soft">
          <Link
            href="/letterbox"
            className="text-ink underline decoration-copper/50 underline-offset-4 hover:decoration-copper"
          >
            Add yours to the letterbox
          </Link>{" "}
          — it will be kept in this browser, not in the drawers.
        </p>
      </section>
    </SiteShell>
  );
}