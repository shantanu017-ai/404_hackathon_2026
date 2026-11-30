"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CounterDesk } from "@/components/counter-desk";
import { SoundToggle } from "@/components/sound-toggle";
import { COPY, LANGS, ROOM_COPY } from "@/lib/i18n";
import { readLang, subscribeLang, writeLang, type Lang } from "@/lib/lang";
import { composeLetter, safePath, type Letter } from "@/lib/letter";
import { readLedger, recordVisit } from "@/lib/ledger";
import { ROOMS, suggestRoute, type Room } from "@/lib/routes";
import { playClick, playPaper } from "@/lib/sound";

type Props = {
  serverPath: string | null;
  serverLetter: Letter | null;
};

export function NotFoundHero({ serverPath, serverLetter }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [path, setPath] = useState<string | null>(serverPath);
  const [letter, setLetter] = useState<Letter | null>(serverLetter);
  const [roomZero, setRoomZero] = useState(false);
  const [deskKey, setDeskKey] = useState(0);
  const [filed, setFiled] = useState<string | null>(null);
  const [filedAt, setFiledAt] = useState("");
  const [misses, setMisses] = useState<{ count: number; before: string | null } | null>(null);
  const [offline, setOffline] = useState(false);
  const [lang, setLangState] = useState<Lang>("en");
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    setLangState(readLang());
    return subscribeLang(setLangState);
  }, []);

  // The counter keeps the visitor's own time, so the page is never a still.
  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString(
          lang === "hi" ? "hi-IN" : lang === "es" ? "es-ES" : "en-GB",
          { hour: "2-digit", minute: "2-digit" },
        ),
      );
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, [lang]);

  const chooseLang = useCallback((next: Lang) => {
    writeLang(next);
  }, []);

  useEffect(() => {
    const live = safePath(window.location.pathname);
    if (live !== serverPath) {
      setPath(live);
      setLetter(composeLetter(live));
    }

    const before = readLedger();
    const after = recordVisit(live);
    if (after.visits > 1) setMisses({ count: after.visits, before: before.lastPath });

    setOffline(!navigator.onLine);
    const goOnline = () => setOffline(false);
    const goOffline = () => setOffline(true);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    // The online flag alone misses some offline modes, so also probe reachability.
    if (navigator.onLine) {
      fetch("/sw.js", { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(4000) })
        .then(() => setOffline(false))
        .catch(() => setOffline(true));
    }

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, [serverPath]);

  const suggestion = suggestRoute(path);
  const room: Room = suggestion?.room ?? ROOMS[0];
  const t = COPY[lang];
  const roomName = (candidate: Room) =>
    ROOM_COPY[lang][candidate.num]?.name ?? candidate.name;
  const filedRoom = filed ? ROOMS.find((r) => r.num === filed) ?? null : null;

  const openLetter = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    playPaper();
    dialog.showModal();
    requestAnimationFrame(() => dialog.focus());
  }, []);

  const closeLetter = useCallback(() => {
    dialogRef.current?.close();
    setRoomZero(false);
    setFiled(null);
    setFiledAt("");
    setDeskKey((key) => key + 1);
  }, []);

  const onBackdrop = useCallback(
    (event: React.MouseEvent<HTMLDialogElement>) => {
      if (event.target === dialogRef.current) closeLetter();
    },
    [closeLetter],
  );

  const fileRoom = useCallback((target: Room) => {
    playClick();
    setFiled(target.num);
    setFiledAt(
      new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" })
        .format(new Date())
        .toUpperCase(),
    );
  }, []);

  return (
    <section aria-labelledby="miss-title">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-11 px-5 pb-12 pt-9 sm:px-8 md:pt-12 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 shrink-0 bg-copper/60" />
              <span>{t.eyebrow}</span>
            </p>
            <div
              role="group"
              aria-label={t.language}
              className="flex items-center gap-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em]"
            >
              {LANGS.map((entry) => (
                <button
                  key={entry.code}
                  type="button"
                  lang={entry.code}
                  aria-pressed={lang === entry.code}
                  title={entry.label}
                  onClick={() => chooseLang(entry.code)}
                  className={`min-h-[32px] px-2 transition-colors ${
                    lang === entry.code
                      ? "text-ink underline decoration-copper decoration-2 underline-offset-4"
                      : "text-ink-soft/70 hover:text-ink"
                  }`}
                >
                  {entry.short}
                </button>
              ))}
            </div>
          </div>

          <h1
            id="miss-title"
            className="mt-5 font-display text-[42px] leading-[1.02] tracking-[-0.022em] sm:text-[58px] lg:text-[64px] xl:text-[70px]"
          >
            {t.titleA} <em className="italic text-copper">{t.titleB}</em>
          </h1>

          <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.62] text-ink-soft sm:text-[17.5px]">
            {t.intro}
          </p>

          <div className="mt-8 max-w-[46ch] border-y border-ink/15 py-4">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              {t.heldFor}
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
            {letter && (
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft/70">
                {t.received(letter.receipt)}
              </p>
            )}
          </div>

          {misses && (
            <p className="mt-3 max-w-[46ch] text-[12px] leading-snug text-ink-soft/85">
              {t.lostTimes(misses.count)}
              {misses.before && (
                <>
                  {" "}
                  {t.lastTime(misses.before)}
                </>
              )}
            </p>
          )}

          <p className="mt-5 max-w-[46ch] text-[13.5px] leading-[1.65] text-ink-soft">
            {t.explain}
          </p>

          {offline && (
            <p className="mt-4 max-w-[46ch] border-l-2 border-copper/50 pl-3 text-[12.5px] leading-snug text-ink-soft">
              {t.offline}
            </p>
          )}

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={openLetter}
              className="group inline-flex min-h-[52px] items-center gap-3 bg-strawberry px-6 py-3.5 text-[14px] font-medium tracking-[0.01em] text-paper transition-colors hover:bg-ink"
            >
              {t.open}
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
            <p className="text-[12.5px] leading-snug text-ink-soft">
              <Link
                href="/"
                className="underline decoration-copper/50 underline-offset-4 transition-colors hover:text-ink hover:decoration-copper"
              >
                {t.orStraight(roomName(ROOMS[0]))}
              </Link>
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <CounterDesk
            key={deskKey}
            onOpen={openLetter}
            className="paper-grain px-3 py-4 sm:px-5 sm:py-6"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-ink-soft/70">
              <span className="relative flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-copper/80"
                />
                <span>
                  {t.counterLabel}
                  {clock ? `, ${clock}` : ""}
                </span>
              </span>
              <span aria-hidden="true" className="text-ink/20">
                ·
              </span>
              <span>{t.deskLine}</span>
            </p>
            <SoundToggle />
          </div>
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
              No. {letter?.receipt ?? "000404"}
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
              I held your room for {letter?.years ?? 39} years and never once
              found the door. {letter?.reason ?? "It was pencilled in and never redrawn."}
            </p>
            <p>
              What I was after was {letter?.aimed ?? "a way in"}. I asked at the
              counter. I checked the registry. I stopped asking in{" "}
              {letter?.stopped ?? 1991}.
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
            <p className="pt-1 text-right">
              — {letter?.occupant ?? "M. Barreau"}, last occupant
            </p>
          </div>

          <div className="mt-6 border-t border-dashed border-ink/25 pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                {t.filingDesk}
              </p>
              <p className="text-[11px] text-ink-soft/75">
                {filedRoom ? t.filedDone : t.filedAsk}
              </p>
            </div>

            <fieldset className="mt-3">
              <legend className="sr-only">
                Choose the room this letter should be filed with
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {ROOMS.map((candidate) => {
                  const chosen = filed === candidate.num;
                  const guess = suggestion?.room.num === candidate.num;
                  return (
                    <label
                      key={candidate.num}
                      className="relative flex cursor-pointer items-baseline gap-2.5 border border-ink/20 bg-paper/50 px-3 py-2.5 transition-colors hover:border-ink/45 has-[:checked]:border-strawberry has-[:checked]:bg-strawberry/[0.07] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-copper"
                    >
                      <input
                        type="radio"
                        name="tray"
                        value={candidate.num}
                        checked={chosen}
                        onChange={() => fileRoom(candidate)}
                        className="sr-only"
                      />
                      <span className="font-display text-[11px] text-copper" aria-hidden="true">
                        {candidate.num}
                      </span>
                      <span className="text-[13px] leading-tight text-ink">
                        {roomName(candidate)}
                        {guess && (
                          <span className="mt-0.5 block text-[9.5px] uppercase tracking-[0.12em] text-ink-soft/75">
                            {t.guess}
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3" aria-live="polite">
              {filedRoom ? (
                <>
                  <div aria-hidden="true" className="stamp">
                    <span>Filed</span>
                    <span className="stamp-date">{filedAt}</span>
                  </div>
                  <div>
                    <p className="text-[12.5px] text-ink-soft">
                      {t.filedWith(roomName(filedRoom))}
                    </p>
                    <Link
                      href={filedRoom.href}
                      className="mt-1.5 inline-flex min-h-[44px] items-center gap-2 bg-strawberry px-4 text-[13px] font-medium text-paper transition-colors hover:bg-ink"
                    >
                      {t.takeTo(roomName(filedRoom))}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </>
              ) : (
                <p className="text-[12.5px] leading-snug text-ink-soft">
                  {suggestion ? t.guessMarked : t.noGuess}
                </p>
              )}
            </div>

            {suggestion && !filedRoom && (
              <Link
                href={suggestion.room.href}
                className="mt-2 inline-block text-[12px] text-ink-soft underline decoration-copper/40 underline-offset-4 transition-colors hover:text-ink"
              >
                {t.orStraight(roomName(suggestion.room))}
              </Link>
            )}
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
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                Or take the other number.{" "}
                <Link
                  href="/room-04"
                  prefetch={false}
                  className="text-ink underline decoration-copper/60 underline-offset-4 hover:decoration-copper"
                >
                  Try the door at 04
                </Link>
                . The registry says it was struck, but the handle is warm.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={closeLetter}
              className="min-h-[44px] border border-ink/25 px-4 text-[12.5px] font-medium text-ink transition-colors hover:border-ink/60 hover:bg-paper-deep/50"
            >
              {t.sealAgain}
            </button>
            <Link
              href="/letterbox"
              className="text-[12.5px] text-ink-soft underline decoration-copper/50 underline-offset-4 transition-colors hover:text-ink"
            >
              {t.leaveNote}
            </Link>
          </div>
        </div>
      </dialog>

      <noscript>
        <div className="mx-auto mb-14 max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[640px] border border-ink/20 bg-[#fbf6ec] p-6">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-copper">
              Forwarding notice · No. {letter?.receipt ?? "000404"}
            </p>
            <p className="mt-4 font-hand text-[22px] leading-[1.6] text-strawberry">
              I held your room for {letter?.years ?? 39} years and never once
              found the door. {letter?.reason ?? "It was pencilled in and never redrawn."}{" "}
              What I was after was {letter?.aimed ?? "a way in"}. What I did
              find: the {room.name}, one floor down. Start there.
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