import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE_NAME = "session";

// Controllo ottimistico: solo lettura del cookie, nessuna verifica crittografica
// del JWT (che richiederebbe `jose`, non eseguibile qui in Edge/Proxy senza
// complicazioni). La verifica "vera" avviene in ogni Server Action/Component
// tramite `verifySession()` — vedi lib/session.ts.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const hasSessionCookie = request.cookies.has(COOKIE_NAME);
  if (!hasSessionCookie) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
