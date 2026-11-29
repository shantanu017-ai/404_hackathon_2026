import type { Metadata } from "next";
import { NotFoundHero } from "@/components/not-found-hero";
import { RoomStrip } from "@/components/room-strip";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Room 404 — this address was never built",
  description:
    "The address you asked for was never built. Your letter has been held at the counter since 1987. Open it for a forwarding address.",
};

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundHero />
      <RoomStrip />
    </SiteShell>
  );
}