import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB, dbConfigured } from "@/lib/db";
import { User, AuditLog } from "@/models";
import { createSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { rateLimit, ipOf } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (!rateLimit(`login:${ipOf(req)}`, 8, 10 * 60_000)) return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  const p = loginSchema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  if (!dbConfigured()) return NextResponse.json({ error: "The database is not connected." }, { status: 503 });
  await connectDB();
  const u: any = await User.findOne({ email: p.data.email.toLowerCase(), active: true }).select("+passwordHash");
  const ok = u ? await bcrypt.compare(p.data.password, u.passwordHash) : await bcrypt.compare(p.data.password, "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv");
  if (!u || !ok) return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  await createSession({ uid: String(u._id), role: u.role, name: u.name });
  await AuditLog.create({ actor: u._id, action: "login", entity: "User", entityId: String(u._id) });
  return NextResponse.json({ ok: true, role: u.role });
}
