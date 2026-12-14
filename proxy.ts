import { NextResponse, type NextRequest } from "next/server";

// Next 16 "proxy" (formerly middleware). Two jobs:
// 1. /admin: bounces visitors with no session cookie to the login page early.
//    Convenience only: it is NOT the security boundary - every admin page and
//    server action re-validates the session against the database (lib/auth.ts).
// 2. Public pages: junk query strings that old WordPress plugins, scrapers and
//    directories added to URLs (?wordfence_logHuman=..., ?trk=..., ?ref=...)
//    are removed with a permanent redirect, so Google sees one clean URL.
//    Real campaign parameters (utm_*, gclid, ...) are left alone.
const JUNK_PARAMS = ["wordfence_logHuman", "hid", "trk", "ref", "from", "u", "wpr_mega_menu"];

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    const clean = request.nextUrl.clone();
    for (const key of JUNK_PARAMS) clean.searchParams.delete(key);
    if (clean.search !== request.nextUrl.search) {
      return NextResponse.redirect(clean, 308);
    }
    return NextResponse.next();
  }

  const isLoginPage = pathname.replace(/\/$/, "") === "/admin/login";
  const hasCookie = request.cookies.has("ws_admin_session");

  if (!hasCookie && !isLoginPage) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login/";
    loginUrl.search = "";
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  // The matcher must be static, so each junk parameter is spelled out (keep in sync with JUNK_PARAMS).
  matcher: [
    "/admin",
    "/admin/:path*",
    { source: "/:path*", has: [{ type: "query", key: "wordfence_logHuman" }] },
    { source: "/:path*", has: [{ type: "query", key: "hid" }] },
    { source: "/:path*", has: [{ type: "query", key: "trk" }] },
    { source: "/:path*", has: [{ type: "query", key: "ref" }] },
    { source: "/:path*", has: [{ type: "query", key: "from" }] },
    { source: "/:path*", has: [{ type: "query", key: "u" }] },
    { source: "/:path*", has: [{ type: "query", key: "wpr_mega_menu" }] },
  ],
};
