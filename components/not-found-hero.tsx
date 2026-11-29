"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CounterDesk } from "@/components/counter-desk";
import { suggestRoute } from "@/lib/routes";

export function NotFoundHero() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [path, setPath] = useState<string | null>(null);
  const [roomZero, setRoomZero] = useState(false);
  const [deskKey, setDeskKey] = useState(0);

  useEffect(() => {
    setPath(decodeURIComponent(window.location.pathname));
  }, []);

  const suggestion = suggestRoute(path);
  const room = suggestion?.room ?? {
    num: "02",
    name: "Registry",
    href: "/registry",
    blurb: "Every room in the building, and who holds the key.",
    tokens: [],
  };

  const openLetter = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    requestAnimationFrame(() => dialog.focus());
  }, []);

  const closeLetter = useCallback(() => {
    dialogRef.current?.close();
    setRoomZero(false);
    setDeskKey((key) => key + 1);
  }, []);

  const onBackdrop = useCallback((event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeLetter();
  }, [closeLetter]);

  return (
    <section aria-labelledby="miss-title">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-11 px-5 pb-12 pt-9 sm:px-8 md:pt-12 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 shrink-0 bg-copper/60" />
            <span>
              Room 404
              <span className="hidden sm:inline"> · Undeliverable mail</span> ·
              Held since 1987
            </span>
          </p>

          <h1
            id="miss-title"
            className="mt-5 font-display text-[42px] leading-[1.02] tracking-[-0.022em] sm:text-[58px] lg:text-[64px] xl:text-[70px]"
          >
            This address was <em className="italic text-copper">never built.</em>
          </h1>

          <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.62] text-ink-soft sm:text-[17.5px]">
            The mail arrived anyway. Your letter has been on this counter since
            1987 — the wax never quite set. Warm it and read what the last
            occupant left behind.
          </p>

          <div className="mt-8 max-w-[46ch] border-y border-ink/15 py-4">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              Held for the occupant of
            </p>
            <p className="mt-1.5 break-all font-display text-[20px] leading-snug text-strawberry sm:text-[23px]">
              {path ? (
                path
              ) : (
                <span className="text-ink-soft/40" aria-hidden="true">
                  writing it down…
                </span>
              )}
            </p>
          </div>

          <p className="mt-5 max-w-[46ch] text-[13.5px] leading-[1.65] text-ink-soft">
            Nothing is broken on your side. This address isn&rsquo;t deleted or
            moved — it was never built. The building has four rooms that do
            exist, listed below.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={openLetter}
              className="group inline-flex min-h-[52px] items-center gap-3 bg-strawberry px-6 py-3.5 text-[14px] font-medium tracking-[0.01em] text-paper transition-colors hover:bg-ink"
            >
              Open the letter
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
            <p className="text-[12.5px] leading-snug text-ink-soft">
              Or{" "}
              <Link
                href="/"
                className="underline decoration-copper/50 underline-offset-4 transition-colors hover:text-ink hover:decoration-copper"
              >
                go straight to the counter
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <CounterDesk
            key={deskKey}
            onOpen={openLetter}
            className="paper-grain px-3 py-4 sm:px-5 sm:py-6"
          />
          <p className="mt-3 flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.18em] text-ink-soft/70">
            <span>Counter, 6:40 p.m.</span>
            <span>nobody at the desk</span>
          </p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="letter"
        tabIndex={-1}
        aria-labelledby="letter-title"
        onCancel={(event) => {
          event.preventDefault();
          closeLetter();
        }}
        onClose={() => setRoomZero(false)}
        onClick={onBackdrop}
      >
        <div className="letter-sheet relative rotate-[-0.35deg] bg-[#fbf6ec] px-6 pb-7 pt-6 shadow-[0_32px_90px_-24px_rgba(42,33,28,0.6)] sm:px-9 sm:pb-9 sm:pt-8">
          <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-3">
            <p className="text-[9.5px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-copper">
              Bureau of Misplaced Letters
              <span className="mx-2 text-ink/25">·</span>
              Forwarding notice
              <span className="mx-2 text-ink/25">·</span>
              No. 000404
            </p>
            <button
              type="button"
              onClick={closeLetter}
              aria-label="Close the letter"
              className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center text-[18px] text-ink-soft transition-colors hover:text-ink"
            >
              ✕
            </button>
          </div>

          <h2 id="letter-title" className="sr-only">
            A letter from the last occupant of {path ?? "this address"}
          </h2>

          <div className="mt-5 space-y-4 font-hand text-[22px] leading-[1.62] text-strawberry sm:text-[24px]">
            <p>
              To whoever holds{" "}
              <span className="underline decoration-wax/70 decoration-1 underline-offset-4">
                {path ?? "this address"}
              </span>{" "}
              now —
            </p>
            <p>
              I had your room for thirty-eight years and never once found the
              door. There is no room here. I asked at the counter. I checked the
              registry. I stopped asking in 1991.
            </p>
            <p>
              What I did find:{" "}
              <span className="font-semibold">{room.name}</span>, one floor down.
              It has everything this address was supposed to have. Start there.
            </p>
            <p>
              Leave a note in the letterbox before you go. The next one will
              need it.
            </p>
            <p className="pt-1 text-right">— M. Barreau, last occupant</p>
          </div>

          <div className="mt-6 border-t border-dashed border-ink/25 pt-5">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              Forwarding address
            </p>
            <Link
              href={room.href}
              className="mt-1.5 inline-flex items-center gap-2 font-display text-[19px] text-strawberry underline decoration-copper/40 underline-offset-4 transition-colors hover:text-ink"
            >
              Go to the {room.name}
              <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-1 text-[12px] leading-snug text-ink-soft">
              {room.blurb}
              {suggestion
                ? " The clerk thinks that is what you meant."
                : " The clerk has no idea what you meant, and says so."}
            </p>
          </div>

          <p className="mt-5 font-hand text-[20px] leading-[1.55] text-strawberry/90">
            P.S. The plan skips a number. Between 03 and 05 there should be a{" "}
            <button
              type="button"
              onClick={() => setRoomZero((v) => !v)}
              aria-expanded={roomZero}
              className="rounded-sm px-1 font-semibold underline decoration-wax decoration-2 underline-offset-2 transition-colors hover:text-copper"
            >
              0
            </button>
            . Ask the counter about it and they will pretend not to hear you.
          </p>

          {roomZero && (
            <div className="mt-4 border border-ink/20 bg-paper-deep/40 p-4">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-copper">
                Room 0 · found
              </p>
              <p className="mt-1.5 font-display text-[17px] leading-snug">
                It was built. You are standing in it.
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
                Nothing is held here, and nothing is missing here. Take the
                rooms below and go home before the lamps go out.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={closeLetter}
              className="min-h-[44px] border border-ink/25 px-4 text-[12.5px] font-medium text-ink transition-colors hover:border-ink/60 hover:bg-paper-deep/50"
            >
              Seal it again
            </button>
            <Link
              href="/letterbox"
              className="text-[12.5px] text-ink-soft underline decoration-copper/50 underline-offset-4 transition-colors hover:text-ink"
            >
              Leave a note in the letterbox
            </Link>
          </div>
        </div>
      </dialog>

      <noscript>
        <div className="mx-auto mb-14 max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[640px] border border-ink/20 bg-[#fbf6ec] p-6">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-copper">
              Forwarding notice · No. 000404
            </p>
            <p className="mt-4 font-hand text-[22px] leading-[1.6] text-strawberry">
              I had your room for thirty-eight years and never once found the
              door. There is no room here. What I did find: the {room.name}, one
              floor down. Start there.
            </p>
            <p className="mt-4">
              <Link
                href={room.href}
                className="font-display text-[18px] text-strawberry underline underline-offset-4"
              >
                Go to the {room.name} →
              </Link>
            </p>
          </div>
        </div>
      </noscript>
    </section>
  );
}