import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Edge-level gate: a valid session cookie is required. Role checks happen again server-side (requireRole).
export async function middleware(req: NextRequest) {
  const token = req.cookies.get("rr_session")?.value;
  const login = new URL("/login", req.url);
  login.searchParams.set("next", req.nextUrl.pathname);
  if (!token) return NextResponse.redirect(login);
  try {
    await jwtVerify(token, new TextEncoder().encode(process.env.AUTH_SECRET || "dev-only-secret-do-not-use-in-production"));
    return NextResponse.next();
  } catch { return NextResponse.redirect(login); }
}
export const config = { matcher: ["/admin/:path*", "/learn/:path*"] };
