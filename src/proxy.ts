import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The /notes section is a static Quartz site built into public/notes/
// (see notes/ and `npm run notes:build`). Quartz emits `page.html` and
// `folder/index.html` and links to them with extensionless, relative URLs,
// so folder URLs must keep their trailing slash.
//
// `skipTrailingSlashRedirect` is on in next.config.ts so /notes/folder/ isn't
// stripped; this proxy restores the default slash-stripping everywhere else.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/notes") {
    return NextResponse.redirect(new URL("/notes/", request.url), 308);
  }

  if (pathname.startsWith("/notes/")) {
    if (pathname.endsWith("/")) {
      return NextResponse.rewrite(new URL(`${pathname}index.html`, request.url));
    }
    const lastSegment = pathname.slice(pathname.lastIndexOf("/") + 1);
    if (!lastSegment.includes(".")) {
      return NextResponse.rewrite(new URL(`${pathname}.html`, request.url));
    }
    return NextResponse.next();
  }

  if (pathname !== "/" && pathname.endsWith("/")) {
    const target = pathname.replace(/\/+$/, "") + request.nextUrl.search;
    return NextResponse.redirect(new URL(target, request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico).*)"],
};
