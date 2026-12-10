import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Progress } from "@/models";
import { getSession } from "@/lib/auth";

const schema = z.object({ topic: z.string().max(80), score: z.number().int().min(0).max(100), total: z.number().int().min(1).max(100) });
export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success || p.data.score > p.data.total) return NextResponse.json({ error: "Invalid result" }, { status: 400 });
  await connectDB();
  await Progress.create({ student: s.uid, kind: "quiz", ...p.data });
  return NextResponse.json({ ok: true });
}
