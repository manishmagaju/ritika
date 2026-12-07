import { NextResponse } from "next/server";
import { connectDB, dbConfigured } from "@/lib/db";
import { Appointment } from "@/models";
import { getSettings } from "@/lib/content";
import { bookingSchema } from "@/lib/validators";
import { rateLimit, ipOf } from "@/lib/rate-limit";
import { clean } from "@/lib/utils";

const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();
const todayNP = () => new Date(Date.now() + 5.75 * 3600_000).toISOString().slice(0, 10); // Nepal is UTC+5:45

export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < todayNP()) return NextResponse.json({ slots: [] });
  const s = await getSettings();
  if (!s.bookingWeekdays.includes(weekday(date))) return NextResponse.json({ slots: [] });
  let taken: string[] = [];
  if (dbConfigured()) { await connectDB(); taken = (await Appointment.find({ date, status: { $in: ["pending", "approved"] } }).select("time").lean()).map((a: any) => String(a.time)); }
  return NextResponse.json({ slots: s.bookingSlots.filter((t) => !taken.includes(t)) });
}

export async function POST(req: Request) {
  if (!rateLimit(`book:${ipOf(req)}`, 5, 10 * 60_000)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  const parsed = bookingSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  const d = parsed.data; const s = await getSettings();
  if (d.date < todayNP() || !s.bookingWeekdays.includes(weekday(d.date)) || !s.bookingSlots.includes(d.time))
    return NextResponse.json({ error: "That time is not available. Please choose another." }, { status: 400 });
  if (!dbConfigured()) return NextResponse.json({ error: "Booking is not available yet because the database is not connected." }, { status: 503 });
  await connectDB();
  try {
    await Appointment.create({ ...d, name: clean(d.name), phone: clean(d.phone || ""), message: clean(d.message || "") });
  } catch (e: any) {
    if (e?.code === 11000) return NextResponse.json({ error: "Someone just booked that time. Please choose another slot." }, { status: 409 });
    throw e;
  }
  return NextResponse.json({ ok: true });
}
