import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-8 text-[12px] leading-relaxed text-ink-soft sm:px-8 md:flex-row md:items-baseline md:justify-between lg:px-12">
        <p className="max-w-[52ch]">
          The Bureau of Misplaced Letters is a work of fiction, built for the{" "}
          <a
            href="https://hax.baby/hack404"
            className="underline decoration-copper/50 underline-offset-2 hover:text-ink"
            rel="noreferrer"
            target="_blank"
          >
            haX.baby 404 Hackathon
          </a>
          , November 2026. Every room, letter and name in it is invented.
        </p>
        <p className="shrink-0">
          No trackers. No cookies.{" "}
          <Link
            href="/letterbox"
            className="underline decoration-copper/50 underline-offset-2 hover:text-ink"
          >
            Notes stay in this browser
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}