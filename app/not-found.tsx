import type { Metadata } from "next";
import { headers } from "next/headers";
import { NotFoundHero } from "@/components/not-found-hero";
import { RoomStrip } from "@/components/room-strip";
import { SiteShell } from "@/components/site-shell";
import { composeLetter, safePath } from "@/lib/letter";

export const metadata: Metadata = {
  title: "Room 404 — this address was never built",
  description:
    "The address you asked for was never built. Your letter has been held at the counter since 1987. Open it for a forwarding address.",
  openGraph: {
    title: "Room 404 — this address was never built",
    description:
      "The mail arrived anyway. Your letter has been held at the counter since 1987 — open it for a forwarding address.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Room 404 — this address was never built",
    description:
      "The mail arrived anyway. Your letter has been held at the counter since 1987.",
  },
};

export default async function NotFound() {
  const forwarded = (await headers()).get("x-bureau-path");
  const path = forwarded ? safePath(forwarded) : null;

  return (
    <SiteShell>
      <NotFoundHero serverPath={path} serverLetter={path ? composeLetter(path) : null} />
      <RoomStrip />
    </SiteShell>
  );
}