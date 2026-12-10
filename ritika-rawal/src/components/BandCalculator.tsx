"use client";
import { useState } from "react";
type Row = { min: number; band: number };
const lookup = (rows: Row[], n: number) => [...rows].sort((a, b) => b.min - a.min).find((r) => n >= r.min)?.band ?? 0;

export default function BandCalculator({ listening, academic, general }: { listening: Row[]; academic: Row[]; general: Row[] }) {
  const [l, setL] = useState(""); const [r, setR] = useState(""); const [type, setType] = useState<"academic" | "general">("academic");
  const valid = (v: string) => v !== "" && Number(v) >= 0 && Number(v) <= 40 && Number.isInteger(Number(v));
  const lb = valid(l) ? lookup(listening, Number(l)) : null;
  const rb = valid(r) ? lookup(type === "academic" ? academic : general, Number(r)) : null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className="label" htmlFor="l">Listening correct (0–40)</label><input id="l" inputMode="numeric" className="field" value={l} onChange={(e) => setL(e.target.value)} /></div>
        <div><label className="label" htmlFor="r">Reading correct (0–40)</label><input id="r" inputMode="numeric" className="field" value={r} onChange={(e) => setR(e.target.value)} /></div>
        <div><label className="label" htmlFor="t">Reading type</label>
          <select id="t" className="field" value={type} onChange={(e) => setType(e.target.value as any)}><option value="academic">Academic</option><option value="general">General Training</option></select></div>
      </div>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-paper p-4"><dt className="text-sm text-muted">Estimated Listening band</dt><dd className="text-3xl font-semibold">{lb ?? "–"}</dd></div>
        <div className="rounded-lg bg-paper p-4"><dt className="text-sm text-muted">Estimated Reading band</dt><dd className="text-3xl font-semibold">{rb ?? "–"}</dd></div>
      </dl>
      <p className="mt-5 text-sm text-muted">These are indicative practice estimates from an editable conversion table. Official IELTS results may differ, and Writing and Speaking are assessed separately by trained examiners.</p>
    </div>
  );
}
