import type { Metadata } from "next";
import { Fraunces, Inter_Tight, Caveat } from "next/font/google";
import { OfflineRegistrar } from "@/components/offline-registrar";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const deployHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? null;

export const metadata: Metadata = {
  metadataBase: deployHost ? new URL(`https://${deployHost}`) : undefined,
  title: {
    default: "The Bureau of Misplaced Letters",
    template: "%s · The Bureau of Misplaced Letters",
  },
  description:
    "A small fictional bureau that has been holding undeliverable mail since 1987. Four rooms, one missing, and a lamp that still works.",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} ${caveat.variable}`}
    >
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        {children}
        <OfflineRegistrar />
      </body>
    </html>
  );
}