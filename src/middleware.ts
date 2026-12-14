import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Se usa middleware.ts (runtime edge) y no proxy.ts (runtime Node de Next 16) porque el
// adaptador de Cloudflare (OpenNext) todavía no soporta el middleware en Node.
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin")) return updateSession(request);

  const requestHeaders = new Headers(request.headers);
  const english = pathname === "/en" || pathname.startsWith("/en/");
  requestHeaders.set("x-locale", english ? "en" : "es");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
