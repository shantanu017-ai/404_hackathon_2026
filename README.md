# The Bureau of Misplaced Letters — Room 404

A custom 404 page for the [haX.baby 404 Hackathon](https://hax.baby/hack404) (Transmission #002, 29–30 Nov 2026), world **04-B · Cute**.

The site is a small, fictional bureau that has been holding undeliverable mail since 1987. Every URL is an address in the building. Ask for one that was never built and you get a sealed letter, held at the counter, addressed to you — **written on the server for that exact URL** — with a note from the previous occupant, a filing desk to sort it, and a forwarding route to a room that actually exists.

**Live demo:** _add URL after deploy_
**Broken link to try:** `/registry/room-9` (or `/a/b/c`)
**Repo:** _add URL after push_

## Stack

- **Next.js 15** (App Router, React 19, TypeScript strict)
- **Tailwind CSS v4** (theme tokens in `app/globals.css`)
- **next/font** self-hosted Fraunces, Inter Tight, Caveat
- Motion is installed but the page ships without it: transitions plus a few ambient CSS keyframes (envelope float, lamp breath, dust drift, seal tick, bell swing), all collapsed to zero duration under `prefers-reduced-motion`; the lamp follows the pointer from one imperative `requestAnimationFrame` loop. No GSAP, no Lenis — there is nothing on this page worth hijacking the scroll for.
- No analytics, no cookies, no tracking, no backend, no database.

## The signature interaction

The counter is not a picture, and it does not sit still. The envelope floats a hair, the lamp's halo breathes, dust drifts up through the light and the dashed ring on the seal turns slowly; the caption keeps the visitor's own local time with a pulsing dot. A small brass bell sits on the counter: click it (or Tab to it and press Enter) and it swings, dings, and the hint admits that nobody is coming.

Move the pointer (or a finger) across the counter: the lamp's shade swings toward your light, a warm pool falls on the paper, and if you hold the pool on the wax seal for about a second and a half, the seal softens, lifts, and the letter opens by itself. A copper ring around the seal fills while you hold it. Ambient motion pauses the moment the letter opens.

It is driven imperatively — one `pointermove` listener and a `requestAnimationFrame` loop that writes a `--heat` custom property, so nothing re-renders while you move. The interaction is a flourish, not a gate: the **Open the letter** button always works, keyboard users never need to hold anything, and with JavaScript disabled the `<noscript>` block carries the whole letter.

## The four systems behind the page

**1 · A letter per URL, written on the server.** `middleware.ts` forwards the typed path as a request header; `app/not-found.tsx` renders it on demand, so the HTML that arrives already knows where you were. `lib/letter.ts` hashes the path (FNV-1a → mulberry32) and picks an occupant, a year the room was struck, a reason, an aim and a receipt number from hand-written lists. Deterministic: the same URL gives the same letter every visit, in any browser, and the visible page never depends on client JS to say something true.

**2 · A filing desk.** The letter ends with the visitor's side of the job: where does this one belong? Four radio trays; the clerk's guess (from the URL) is labelled as a guess. Choosing one presses a timestamped stamp and only then reveals the primary way out — "Take the letter to the Registry". State resets when you close it.

**3 · A memory of being lost.** `lib/ledger.ts` keeps a small `localStorage` ledger. Come back after missing two URLs and the page tells you: *"This browser has been lost 2 times. Last time you asked for /registry/room-9."* Same-path reloads within 2 s count once.

**4 · It works offline.** `public/sw.js` (production only) caches the bureau's 404 document at install, keeps the last 24 pages you actually visited, and caches CSS/JS/fonts. Offline, a missing URL still renders the styled 404 with a real **404** status and a visible note that this is the counter kept in your browser — and pages you have visited come back at 200.

The share card (`app/opengraph-image.png`, with `openGraph`/`twitter` metadata) is rendered from the same type and tokens, so a link to any dead URL posts as the bureau rather than as a generic 404.

**5 · Room 04, for the curious.** The building plan skips a number. The registry gap and the letter's P.S. both point at it; `/room-04` is a quiet, dark sorting room you can only reach by noticing. Pull the cord and the room tells you what it kept, plus what the ledger remembers about you.

**6 · A room tone you choose to hear.** The page is silent on load and there is no autoplay: a visible **Sound off** control sits under the counter (and in Room 04). Turn it on and you get a low room hum plus soft paper and click sounds on the letter and the filing desk. The preference is stored, and every sound respects the mute.

**7 · Help in three languages.** The lost visitor can switch the 404 between English, हिन्दी and Español — headline, letter framing, the filing desk, the escape route and the room strip all translate — and the choice persists. Room names and blurbs translate too, so a lost visitor who does not read English can still find their way out.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build
npx tsc --noEmit             # type check
```

## How the real HTTP 404 works

The entire containment gate rests on one file: **`app/not-found.tsx`**.

- Next.js App Router renders it for **any** unmatched route and returns document status **404** — `/nope` and `/a/b/c` alike.
- There is **no** catch-all segment (`app/[...slug]/page.tsx`) and **no** rewrite to `/index.html` with a 200. Both would mask missing routes as successful, which the hackathon forbids.
- Assets stay root-relative under `/_next/*`, so CSS, JS and fonts resolve correctly from deep paths.
- `middleware.ts` forwards the path in `x-bureau-path`; the server composes the letter for it. If the browser is showing a cached copy for a different path, the client recomputes the same letter from `window.location.pathname` — same hash, same result.

Verify after deploying:

```bash
curl -I https://your-deploy.vercel.app/this-does-not-exist   # expect HTTP/2 404
curl -I https://your-deploy.vercel.app/a/b/c                 # expect HTTP/2 404
curl -I https://your-deploy.vercel.app/                      # expect HTTP/2 200
```

## Routes

| Route        | What it is                                               |
| ------------ | -------------------------------------------------------- |
| `/`          | Front counter — the site the 404 belongs to               |
| `/registry`  | Every room in the building; numbers 01, 02, 03, 05        |
| `/archive`   | Filed letters from addresses that were never built        |
| `/letterbox` | Guestbook — notes kept in `localStorage`                  |
| `/room-04`   | The room the plan skipped; noindex, reached by noticing   |
| any other    | **Room 404** — the sealed letter and its forwarding notice |

## Side quests shipped

1. **The guestbook of the lost** — `/letterbox` keeps notes for the next visitor, in-browser only, seeded with three notes from the building.
2. **It knows the way back** — `lib/routes.ts` matches the broken path against room names and tokens (exact, then Levenshtein ≤ 2) and only claims a guess when one is plausible; otherwise the clerk "has no idea, and says so".
3. **A secret for the curious** — the plan skips room 04. The P.S. in the letter and the gap in the registry both lead to `/room-04`, a sorting room with a cord to pull.
4. **Works offline** — the counter, its fonts and its lamp are kept in a service worker; see above.

## Accessibility

- Focus-visible rings on every interactive element, semantic landmarks, skip link.
- The letter is a native `<dialog>`: focus is trapped while open, `Escape` closes it, focus returns to the opener.
- **Colour contrast** measured against the paper background: ink 13.5:1, ink-soft 7.0:1, strawberry 10.0:1, copper 4.6:1; wax (3.1:1) is used for graphics only.
- The lamp interaction is pointer-only sugar; every path through the page is reachable with Tab and Enter.
- `prefers-reduced-motion` collapses every transition and animation to an instant end state; the letter and Room 04 still open.
- Silent on load: there is no autoplay and no audio until the visitor turns the visible **Sound off** control on.

## What was tested

`node scripts/qa.mjs` drives a production build (`npx next start`) in headless Chrome and asserts, on every run:

- document status **404** for `/registry/room-9`, `/nope` and `/a/b/c`
- zero page errors; the only console errors are the document's own 404
- holding the lamp on the seal opens the letter; the button opens it too; `Escape` closes it and the seal returns
- the filing desk: four trays, picking the clerk's guess stamps a dated mark, reveals the tray-specific escape link, arrow keys move between trays, and closing the letter resets the desk
- the ledger: after a second miss on a fresh path, the page reports both the count and the previous path
- the signature motion: the envelope, halo, seal ring, dust and counter dot all run under `no-preference`, and the two desk frames differ a second apart
- the bell: swings, sets `is-ringing`, and the hint changes to "Nobody comes…" (also reachable with Tab + Enter)
- Room 04: the cord reveals the note, the ledger line renders, the sound control works
- sound: off on load (`aria-pressed="false"`), turning it on stores the preference, the label and `aria-pressed` follow
- languages: EN → हिन्दी → ES translate the headline and room strip, `<html lang>` follows, the choice survives a reload
- **reduced motion**: animations collapse to ~0 ms and the letter still opens
- **true offline**: a second browser with a dead proxy and the primed cache still gets a styled 404 with real status 404 for an unvisited path, and the "No network" note is shown
- no horizontal overflow at 390 px or 360 px
- the favicon loads (`icon.svg`, 150×150); a real `curl` run confirms 404s for misses and 200s for the four rooms

Screenshots land in `.qa/` (git-ignored) for a human to look at.

## Honest disclosure

- **Design and code** were written during the sprint window with an AI pair (Qoder / Claude) acting as design partner, pair programmer and reviewer. Copy, art direction, component code and QA were produced in that collaboration and reviewed by the human author.
- **Fonts:** Fraunces, Inter Tight and Caveat, all SIL Open Font License, served via `next/font`.
- **Art:** every illustration is hand-authored SVG in this repository (`components/counter-scene.tsx`, `app/icon.svg`). No third-party images.
- **No copied templates.** The reference "worlds" published by the organisers were used for tone only; this setting, the letter, the registry and the Room 0 secret are original to this project.

## Contents

```
app/
  layout.tsx        fonts, metadata, offline registrar
  page.tsx          front counter
  not-found.tsx     Room 404 — the deliverable (server-composed letter)
  opengraph-image.png  share card
  registry/         building directory (with the missing 04)
  archive/          filed letters
  letterbox/        guestbook
  room-04/          the room the plan skipped
  icon.svg          wax-seal favicon
components/
  not-found-hero.tsx  the letter, dialog, filing desk, ledger, language switch
  counter-scene.tsx   SVG envelope + lamp
  counter-desk.tsx    the lamp/light/seal interaction
  room-strip.tsx      always-visible escape route
  room-04-panel.tsx   the cord, the registry note, the ledger line
  sound-toggle.tsx    visible mute, silent default
  offline-registrar.tsx  production-only service worker registration
  guestbook.tsx       localStorage guestbook
lib/
  routes.ts         room list + fuzzy suggestion
  letter.ts         deterministic letter per path
  ledger.ts         "this browser has been lost n times"
  notes.ts          seed notes + storage key
  i18n.ts           EN / हिन्दी / ES copy and room names
  lang.ts           language choice, persisted
  sound.ts          opt-in room tone and paper sounds
middleware.ts       forwards the typed path to the 404 renderer
public/
  sw.js             offline cache
scripts/
  qa.mjs            headless-Chrome checks + screenshots
```