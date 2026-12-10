import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB, dbConfigured } from "@/lib/db";
import { User } from "@/models";
import { createSession } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";
import { rateLimit, ipOf } from "@/lib/rate-limit";
import { clean } from "@/lib/utils";

export async function POST(req: Request) {
  if (!rateLimit(`reg:${ipOf(req)}`, 5, 60 * 60_000)) return NextResponse.json({ error: "Too many sign-ups from this network. Try later." }, { status: 429 });
  const p = registerSchema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0]?.message || "Check your details." }, { status: 400 });
  if (!dbConfigured()) return NextResponse.json({ error: "The database is not connected." }, { status: 503 });
  await connectDB();
  if (await User.exists({ email: p.data.email.toLowerCase() })) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  // Role is always "student": staff accounts are created only by admins / the seed script.
  const u: any = await User.create({ name: clean(p.data.name), email: p.data.email, passwordHash: await bcrypt.hash(p.data.password, 12), role: "student", learningPath: p.data.learningPath });
  await createSession({ uid: String(u._id), role: "student", name: u.name });
  return NextResponse.json({ ok: true });
}
