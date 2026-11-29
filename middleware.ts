import { NextResponse, type NextRequest } from "next/server";

/**
 * Hands the typed path to the not-found page, which cannot read the URL on the
 * server by itself. The path is encoded so non-ASCII addresses survive the
 * trip; nothing else is stored, read or forwarded.
 */
export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-bureau-path", encodeURIComponent(request.nextUrl.pathname));
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Node runtime: Vercel refuses Edge middleware for unclaimed deployments.
  runtime: "nodejs",
  matcher: ["/((?!_next/|icon.svg|favicon.ico).*)"],
};