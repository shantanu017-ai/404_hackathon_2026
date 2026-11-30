export type Lang = "en" | "hi" | "es";

const KEY = "bml.lang.v1";
const listeners = new Set<(lang: Lang) => void>();

export function readLang(): Lang {
  let lang: Lang = "en";
  try {
    const value = localStorage.getItem(KEY);
    if (value === "en" || value === "hi" || value === "es") lang = value;
  } catch {
    /* storage blocked */
  }
  // The server always renders lang="en"; restore the saved language on mount
  // so screen readers and the browser agree with what is on screen.
  document.documentElement.lang = lang;
  return lang;
}

export function writeLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* storage blocked */
  }
  document.documentElement.lang = lang;
  for (const fn of listeners) fn(lang);
}

export function subscribeLang(fn: (lang: Lang) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}