import type { Metadata } from "next";
import Link from "next/link";
import { Room04Panel } from "@/components/room-04-panel";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Room 04",
  description: "Not on any plan. Still here.",
  robots: { index: false, follow: false },
};

export default function Room04Page() {
  return (
    <SiteShell>
      <section className="bg-ink text-paper">
        <div
          className="relative"
          style={{
            backgroundImage:
              "radial-gradient(rgba(241, 230, 214, 0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-14 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20">
            <p className="eyebrow text-wax">Room 04 · not on any plan</p>
            <h1 className="mt-5 max-w-[18ch] font-display text-[44px] leading-[1.02] tracking-[-0.022em] text-paper sm:text-[62px] lg:text-[72px]">
              You found the room they struck.
            </h1>
            <p className="mt-6 max-w-[54ch] text-[15.5px] leading-[1.7] text-paper/70 sm:text-[17px]">
              In 1987 the survey stopped at the north wall and never came back.
              A room had already been drawn here, so the plan kept the number
              and dropped the room. The key, they say, was never cut.
            </p>

            <Room04Panel />

            <noscript>
              <div className="mt-10 max-w-[52ch] border border-paper/20 p-5">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-wax">
                  Registry, hand-corrected
                </p>
                <p className="mt-2 font-display text-[16px] text-paper/90">
                  04 · Sorting room · the key is held by nobody
                </p>
                <p className="mt-3 font-hand text-[22px] text-[#e9c79c]">
                  Nothing kept the door shut. The number was enough. — The last key
                </p>
              </div>
            </noscript>

            <p className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-paper/15 pt-6 text-[12.5px] text-paper/55">
              <Link href="/registry" className="underline decoration-paper/25 underline-offset-4 hover:text-paper">
                Back to the registry
              </Link>
              <Link href="/" className="underline decoration-paper/25 underline-offset-4 hover:text-paper">
                Back to the counter
              </Link>
              <span aria-hidden="true" className="hidden sm:inline">
                The room will keep the light on.
              </span>
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}