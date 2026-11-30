"use client";

import { useEffect, useState } from "react";
import { readSound, setSound } from "@/lib/sound";

export function SoundToggle({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(readSound());
  }, []);

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setOn(next);
        setSound(next);
      }}
      className={`inline-flex min-h-[40px] items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] transition-colors ${
        dark ? "text-paper/60 hover:text-paper" : "text-ink-soft hover:text-ink"
      } ${className}`}
    >
      <span aria-hidden="true" className="relative flex h-3 w-4 items-end gap-[2px]">
        <span
          className={`w-[3px] rounded-sm bg-current transition-all ${on ? "h-2" : "h-[3px]"}`}
        />
        <span
          className={`w-[3px] rounded-sm bg-current transition-all ${on ? "h-3" : "h-[5px]"}`}
        />
        <span
          className={`w-[3px] rounded-sm bg-current transition-all ${on ? "h-[7px]" : "h-[7px] opacity-30"}`}
        />
      </span>
      {on ? "Sound on" : "Sound off"}
    </button>
  );
}