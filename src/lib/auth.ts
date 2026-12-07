import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "@/models";

const COOKIE = "rr_session";
const secret = () => {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is required in production");
  return new TextEncoder().encode(s || "dev-only-secret-do-not-use-in-production");
};

export type Session = { uid: string; role: Role; name: string };

export async function createSession(s: Session) {
  const token = await new SignJWT({ ...s }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret());
  cookies().set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function destroySession() { cookies().delete(COOKIE); }

export async function getSession(): Promise<Session | null> {
  const t = cookies().get(COOKIE)?.value;
  if (!t) return null;
  try { const { payload } = await jwtVerify(t, secret()); return payload as unknown as Session; } catch { return null; }
}

export async function requireRole(roles: Role[], loginPath = "/login") {
  const s = await getSession();
  if (!s) redirect(loginPath);
  if (!roles.includes(s.role)) redirect("/");
  return s;
}
export const STAFF: Role[] = ["super_admin", "admin", "mentor"];
export const ADMINS: Role[] = ["super_admin", "admin"];
