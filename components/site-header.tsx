import Link from "next/link";

const NAV = [
  { href: "/registry", label: "Registry" },
  { href: "/archive", label: "Archive" },
  { href: "/letterbox", label: "Letterbox" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-3 px-5 sm:px-8 md:h-[84px] lg:px-12">
        <Link href="/" className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate font-display text-[16px] leading-none tracking-[-0.01em] sm:text-[19px]">
            The Bureau <span className="italic text-copper">of</span> Misplaced
            Letters
          </span>
          <span className="hidden shrink-0 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-ink-soft/80 sm:inline">
            est. 1987
          </span>
        </Link>

        <nav
          aria-label="Rooms"
          className="hidden items-center gap-6 text-[13.5px] text-ink-soft md:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
          <Link
            href="/"
            className="text-[13px] font-medium text-ink-soft underline decoration-copper/40 decoration-1 underline-offset-4 transition-colors hover:text-ink hover:decoration-copper"
          >
            Home
          </Link>
          <span className="hidden rounded-full border border-ink/15 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-ink sm:inline-block">
            Room 404
          </span>
        </div>
      </div>
    </header>
  );
}