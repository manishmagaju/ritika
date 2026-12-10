import { NextResponse } from "next/server";
import { connectDB, dbConfigured } from "@/lib/db";
import { Enquiry } from "@/models";
import { contactSchema } from "@/lib/validators";
import { rateLimit, ipOf } from "@/lib/rate-limit";
import { clean } from "@/lib/utils";

export async function POST(req: Request) {
  if (!rateLimit(`contact:${ipOf(req)}`, 5, 10 * 60_000)) return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form: name, a valid email and a message of 10+ characters are required." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true }); // honeypot
  if (!dbConfigured()) return NextResponse.json({ error: "Messages are not available yet because the database is not connected." }, { status: 503 });
  await connectDB();
  const d = parsed.data;
  await Enquiry.create({ name: clean(d.name), email: d.email, phone: clean(d.phone || ""), topic: clean(d.topic || ""), message: clean(d.message) });
  return NextResponse.json({ ok: true });
}
