import type { Metadata } from "next";
import Link from "next/link";
import { Guestbook } from "@/components/guestbook";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Letterbox",
  description: "Leave a note for whoever gets lost here next.",
};

export default function LetterboxPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1320px] px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <p className="eyebrow">Room 05 · the letterbox</p>
        <h1 className="mt-5 max-w-[20ch] font-display text-[42px] leading-[1.02] tracking-[-0.025em] sm:text-[60px]">
          Leave a note for the next one.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-ink-soft">
          Whoever gets lost here after you will read this before they find the
          door. Keep it short, keep it kind, and do not tell them where the key
          is — they have to look.
        </p>
        <p className="mt-3 max-w-[52ch] text-[12.5px] leading-relaxed text-ink-soft">
          Notes are kept in your own browser only. There is no database and no
          clerk reading over your shoulder.
        </p>

        <div className="mt-10 border-t border-ink/15 pt-8">
          <Guestbook />
        </div>

        <p className="mt-10 text-[13px] text-ink-soft">
          <Link
            href="/"
            className="text-ink underline decoration-copper/50 underline-offset-4 hover:decoration-copper"
          >
            Back to the counter
          </Link>
          .
        </p>
      </section>
    </SiteShell>
  );
}