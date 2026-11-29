import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { ROOMS } from "@/lib/routes";

export default function HomePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1320px] px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20">
        <p className="eyebrow">Est. 1987 · four doors · one missing</p>
        <h1 className="mt-6 max-w-[16ch] font-display text-[46px] leading-[0.98] tracking-[-0.03em] sm:text-[76px] lg:text-[92px]">
          We hold the mail that <em className="italic text-copper">cannot find you.</em>
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-[16.5px] leading-[1.65] text-ink-soft">
              A small bureau for letters with impossible addresses. Four doors
              and a lamp left on for whoever arrives last. Bring an address that
              does not exist and we will hold your letter until you find the
              room you actually wanted.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/registry"
                className="inline-flex min-h-[52px] items-center gap-3 bg-strawberry px-6 text-[14px] font-medium text-paper transition-colors hover:bg-ink"
              >
                Take the room directory
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/letterbox"
                className="text-[13.5px] text-ink-soft underline decoration-copper/50 underline-offset-4 transition-colors hover:text-ink"
              >
                Leave a note instead
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 text-[12.5px]">
              <div>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  Open
                </dt>
                <dd className="mt-1 text-ink">Mon–Fri, 09:00–17:00</dd>
              </div>
              <div>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  Clerk
                </dt>
                <dd className="mt-1 text-ink">Usually at lunch</dd>
              </div>
              <div>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  Held since
                </dt>
                <dd className="mt-1 text-ink">1987</dd>
              </div>
              <div>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  Returns
                </dt>
                <dd className="mt-1 text-ink">Never. It is not our policy.</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h2 className="eyebrow">The four doors</h2>
            <ul className="mt-4">
              {ROOMS.map((room) => (
                <li key={room.href} className="border-t border-ink/15 last:border-b">
                  <Link
                    href={room.href}
                    className="group grid grid-cols-[44px_1fr_auto] items-baseline gap-4 py-5 md:grid-cols-[56px_200px_1fr_auto]"
                  >
                    <span className="font-display text-[15px] text-copper">
                      {room.num}
                    </span>
                    <span className="font-display text-[21px] leading-tight tracking-[-0.01em] transition-colors group-hover:text-strawberry">
                      {room.name}
                    </span>
                    <span className="col-span-3 text-[13px] leading-snug text-ink-soft md:col-span-1">
                      {room.blurb}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden text-ink-soft transition-transform duration-200 group-hover:translate-x-1 group-hover:text-copper md:block"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 border border-ink/20 bg-paper-deep/35 p-5">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-copper">
                Notice, pinned to the counter
              </p>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-ink-soft">
                Room 404 is not on any floor. If you are looking for it, you have
                already found it.{" "}
                <Link
                  href="/room-404"
                  prefetch={false}
                  className="whitespace-nowrap text-ink underline decoration-copper/60 underline-offset-4 hover:decoration-copper"
                >
                  Try the handle
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}