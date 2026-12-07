import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, verifySession } from "./lib/auth";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Allow the unlock screen and authentication endpoint.
  if (
    pathname === "/unlock" ||
    pathname === "/api/unlock"
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!verifySession(token)) {
    const unlockUrl = new URL("/unlock", request.url);

    return NextResponse.redirect(unlockUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};