"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SoundToggle } from "@/components/sound-toggle";
import { readLedger } from "@/lib/ledger";
import { playClick } from "@/lib/sound";

export function Room04Panel() {
  const [lit, setLit] = useState(false);
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    setVisits(readLedger().visits);
  }, []);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-12">
      <div className="relative border border-paper/20 bg-black/25 p-6">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            lit ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(196, 69, 61, 0.22), rgba(196, 69, 61, 0) 62%)",
          }}
        />

        <p className="relative text-[9.5px] font-semibold uppercase tracking-[0.22em] text-paper/50">
          Plaque, brass, screwed in
        </p>
        <div className="relative mt-3 border border-paper/25 px-4 py-3">
          <p className="font-display text-[15px] uppercase tracking-[0.18em] text-paper/90">
            Room 04
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-paper/55">
            Sorting room · struck 1987 · key never cut
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setLit((v) => !v);
            playClick();
          }}
          aria-expanded={lit}
          aria-controls="room04-note"
          className="relative mt-8 flex w-full flex-col items-center gap-2 pb-1 text-[10.5px] uppercase tracking-[0.2em] text-paper/70 transition-colors hover:text-paper"
        >
          <span
            aria-hidden="true"
            className={`h-10 w-px transition-colors ${lit ? "bg-wax" : "bg-paper/30"}`}
          />
          <span
            aria-hidden="true"
            className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
              lit ? "border-wax bg-wax/20" : "border-paper/35"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${lit ? "bg-wax" : "bg-paper/50"}`} />
          </span>
          {lit ? "Let it go dark" : "Pull the cord"}
        </button>

        <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-paper/15 pt-4">
          <SoundToggle dark />
          <Link
            href="/registry"
            className="text-[10.5px] uppercase tracking-[0.18em] text-paper/60 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper"
          >
            Registry
          </Link>
        </div>
      </div>

      <div id="room04-note" className="min-h-[260px]">
        {lit ? (
          <div className="room04-reveal">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-wax">
              Registry, hand-corrected
            </p>
            <p className="mt-3 border-y border-paper/20 py-3 font-display text-[17px] leading-snug text-paper/90">
              04 · Sorting room · the key is held by nobody
            </p>

            <p className="mt-6 font-hand text-[24px] leading-[1.5] text-[#e9c79c]">
              Nothing kept the door shut. The number was enough.
            </p>
            <p className="mt-4 max-w-[52ch] text-[14px] leading-[1.7] text-paper/70">
              Every letter the counter cannot deliver is sorted here, by hand,
              into a wall of pigeonholes. Nobody reads them — that was the
              arrangement with the plan. The room stayed quiet because it was
              never asked to speak.
            </p>
            <p className="mt-4 text-right font-hand text-[21px] text-[#e9c79c]/90">
              — The last key
            </p>

            <p className="mt-6 max-w-[52ch] border-l-2 border-wax/50 pl-3 text-[12.5px] leading-relaxed text-paper/60">
              {visits === null
                ? "Checking the ledger…"
                : visits > 0
                  ? `You were lost ${visits} ${visits === 1 ? "time" : "times"} before you found it.`
                  : "You found it without getting lost once. That is rarer."}
            </p>

            <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center gap-2 bg-paper px-4 text-[13px] font-medium text-ink transition-colors hover:bg-[#e9c79c]"
              >
                Back to the counter
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/letterbox"
                className="text-[12.5px] text-paper/60 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper"
              >
                Leave a note in the letterbox
              </Link>
            </p>
          </div>
        ) : (
          <p className="max-w-[46ch] text-[14px] leading-[1.7] text-paper/45">
            The plaque is the only furniture. Something is hanging from the
            ceiling just out of reach — a cord, a switch, or the end of a very
            old conversation.
          </p>
        )}
      </div>
    </div>
  );
}