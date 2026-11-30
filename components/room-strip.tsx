"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COPY, ROOM_COPY } from "@/lib/i18n";
import { readLang, subscribeLang, type Lang } from "@/lib/lang";
import { ROOMS } from "@/lib/routes";

export function RoomStrip() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    setLang(readLang());
    return subscribeLang(setLang);
  }, []);

  const t = COPY[lang];

  return (
    <nav
      aria-labelledby="rooms-that-exist"
      className="border-t border-ink/10 bg-paper-deep/30"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="rooms-that-exist" className="eyebrow">
            {t.roomsHeading}
          </h2>
          <p className="text-[11.5px] text-ink-soft">{t.roomsNote}</p>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-1 md:grid-cols-4">
          {ROOMS.map((room) => {
            const copy = ROOM_COPY[lang][room.num];
            return (
              <li key={room.href} className="border-t border-ink/15">
                <Link
                  href={room.href}
                  className="group flex min-h-[56px] items-baseline gap-3 py-3.5"
                >
                  <span className="w-6 shrink-0 font-display text-[13px] text-copper">
                    {room.num}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[14.5px] font-medium leading-tight transition-colors group-hover:text-copper">
                      {copy?.name ?? room.name}
                    </span>
                    <span className="mt-0.5 hidden text-[11.5px] leading-snug text-ink-soft sm:block">
                      {copy?.blurb ?? room.blurb}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-ink-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-copper"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}