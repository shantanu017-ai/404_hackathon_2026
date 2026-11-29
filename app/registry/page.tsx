import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { ROOMS } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Registry",
  description: "Every room in the building, and who holds the key.",
};

export default function RegistryPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1320px] px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <p className="eyebrow">Room 02 · the registry</p>
        <h1 className="mt-5 max-w-[20ch] font-display text-[42px] leading-[1.02] tracking-[-0.025em] sm:text-[60px]">
          Every door we have.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-ink-soft">
          The building was drawn with five rooms. Four were built. The registry
          has been copied by hand every year since, so the gap is consistent.
        </p>

        <ul className="mt-10 border-t border-ink/15">
          {ROOMS.map((room) => (
            <li key={room.href} className="border-b border-ink/15">
              <Link
                href={room.href}
                className="group grid grid-cols-[48px_1fr_auto] items-baseline gap-4 py-5 md:grid-cols-[64px_220px_1fr_auto]"
              >
                <span className="font-display text-[15px] text-copper">{room.num}</span>
                <span className="font-display text-[22px] leading-tight transition-colors group-hover:text-strawberry">
                  {room.name}
                </span>
                <span className="col-span-2 text-[13px] leading-snug text-ink-soft md:col-span-1">
                  {room.blurb}
                </span>
                <span aria-hidden="true" className="hidden text-ink-soft md:block">
                  →
                </span>
              </Link>
            </li>
          ))}

          <li className="border-b border-ink/15">
            <div className="grid grid-cols-[48px_1fr] items-baseline gap-4 py-5 md:grid-cols-[64px_220px_1fr]">
              <span className="font-display text-[15px] text-ink-soft/50">04</span>
              <span className="font-display text-[22px] leading-tight text-ink-soft/50 line-through decoration-wax decoration-2">
                — struck from the plan
              </span>
              <span className="col-span-2 text-[13px] leading-snug text-ink-soft md:col-span-1">
                1987. The key was never cut.{" "}
                <Link
                  href="/room-404"
                  prefetch={false}
                  className="whitespace-nowrap text-ink underline decoration-copper/60 underline-offset-4 hover:decoration-copper"
                >
                  Try the handle
                </Link>
                .
              </span>
            </div>
          </li>
        </ul>

        <p className="mt-8 max-w-[52ch] text-[12.5px] leading-relaxed text-ink-soft">
          If you arrived here looking for a page that does not exist, the counter
          can hold your letter. It has been doing that since 1987 and has no
          plans to stop.
        </p>
      </section>
    </SiteShell>
  );
}