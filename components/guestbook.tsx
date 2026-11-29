"use client";

import { useEffect, useState } from "react";
import {
  MAX_NAME,
  MAX_NOTE,
  SEED_NOTES,
  STORAGE_KEY,
  type Note,
} from "@/lib/notes";

function readStored(): Note[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is Note =>
        typeof n === "object" &&
        n !== null &&
        typeof (n as Note).id === "string" &&
        typeof (n as Note).name === "string" &&
        typeof (n as Note).text === "string" &&
        typeof (n as Note).date === "string",
    );
  } catch {
    return [];
  }
}

export function Guestbook() {
  const [notes, setNotes] = useState<Note[]>(SEED_NOTES);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = readStored();
    if (stored.length > 0) setNotes([...stored, ...SEED_NOTES]);
  }, []);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = text.trim();
    if (trimmed.length === 0) {
      setStatus("A note with no words will not survive the post. Try again.");
      return;
    }

    const note: Note = {
      id: `n-${Date.now()}`,
      name: name.trim().slice(0, MAX_NAME) || "Anonymous",
      text: trimmed.slice(0, MAX_NOTE),
      date: new Date().toISOString().slice(0, 10),
    };

    const stored = readStored();
    const next = [note, ...stored].slice(0, 20);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setStatus("This browser refused to keep the note. It was read, at least.");
      return;
    }

    setNotes([...next, ...SEED_NOTES]);
    setName("");
    setText("");
    setStatus("Filed. The next person who gets lost will find it here.");
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="max-w-[560px]">
        <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
          <div>
            <label
              htmlFor="note-text"
              className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
            >
              Your note
            </label>
            <textarea
              id="note-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={MAX_NOTE}
              rows={3}
              placeholder="For whoever gets lost here next…"
              className="mt-2 w-full resize-y border border-ink/25 bg-paper px-3.5 py-2.5 text-[15px] leading-relaxed text-ink placeholder:text-ink-soft/50 focus:border-ink/60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper"
            />
          </div>
          <div>
            <label
              htmlFor="note-name"
              className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
            >
              Sign it
            </label>
            <input
              id="note-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={MAX_NAME}
              placeholder="Optional"
              autoComplete="off"
              className="mt-2 w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-ink/60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="min-h-[48px] bg-strawberry px-5 text-[13.5px] font-medium text-paper transition-colors hover:bg-ink"
          >
            File the note
          </button>
          <p
            aria-live="polite"
            role="status"
            className="text-[12.5px] leading-snug text-ink-soft"
          >
            {status}
          </p>
        </div>
      </form>

      <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <li
            key={note.id}
            className="paper-grain border border-ink/15 bg-[#fbf6ec] p-4"
          >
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
    </div>
  );
}