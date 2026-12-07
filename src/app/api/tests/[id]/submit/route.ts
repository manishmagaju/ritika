import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Test, Question, TestAttempt, TestResult, Submission } from "@/models";
import { getSession } from "@/lib/auth";
import { getSettings } from "@/lib/content";
import { bandFor, scaleTo40 } from "@/lib/band";
import { rateLimit } from "@/lib/rate-limit";
import { clean } from "@/lib/utils";

const body = z.object({ answers: z.record(z.string().max(300)).optional(), text: z.string().max(10000).optional() });
const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Log in to submit." }, { status: 401 });
  if (!rateLimit(`submit:${s.uid}`, 20, 60_000)) return NextResponse.json({ error: "Too many submissions." }, { status: 429 });
  const p = body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  await connectDB();
  const test: any = await Test.findOne({ _id: params.id, published: true }).lean(); if (!test) return NextResponse.json({ error: "Test not found." }, { status: 404 });

  if (test.module === "writing") {
    const text = clean(p.data.text || ""); if (text.split(/\s+/).filter(Boolean).length < 20) return NextResponse.json({ error: "Write at least 20 words before submitting." }, { status: 400 });
    await Submission.create({ test: test._id, student: s.uid, kind: "writing", text }); return NextResponse.json({ ok: true, module: "writing" });
  }
  const qs: any[] = await Question.find({ test: test._id }).sort({ _id: 1 }).lean();
  const answers = p.data.answers || {}; let correct = 0;
  const review = qs.map((q) => {
    const given = norm(answers[String(q._id)] || "");
    const ok = given !== "" && String(q.answer).split("/").map(norm).includes(given);
    if (ok) correct++; return { id: String(q._id), correct: ok, answer: q.answer, explanation: q.explanation || "" };
  });
  const settings = await getSettings();
  const band = bandFor(test.module === "listening" ? settings.bandListening : settings.bandReadingAcademic, scaleTo40(correct, qs.length));
  const attempt = await TestAttempt.create({ test: test._id, student: s.uid, answers, submittedAt: new Date() });
  await TestResult.create({ attempt: attempt._id, student: s.uid, correct, total: qs.length, estimatedBand: band });
  return NextResponse.json({ ok: true, module: test.module, correct, total: qs.length, band, review });
}
