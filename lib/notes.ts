export type Note = {
  id: string;
  name: string;
  text: string;
  date: string;
};

export const SEED_NOTES: Note[] = [
  {
    id: "seed-1",
    name: "Priya",
    text: "Came for a menu, stayed for the lamp. Still not sure which room I was standing in.",
    date: "2026-11-14",
  },
  {
    id: "seed-2",
    name: "Tomás",
    text: "Told the clerk my address. He wrote 'never built' and went back to his crossword.",
    date: "2026-11-21",
  },
  {
    id: "seed-3",
    name: "J.",
    text: "The room was never built, but the light was always on. Leave it on for the next one.",
    date: "2026-11-27",
  },
];

export const STORAGE_KEY = "bml.notes.v1";
export const MAX_NOTE = 140;
export const MAX_NAME = 32;