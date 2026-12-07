"use client";
import { useEffect, useRef, useState } from "react";
type Q = { id: string; type: string; prompt: string; options: string[] };
type Result = { ok: boolean; module: string; correct?: number; total?: number; band?: number; review?: { id: string; correct: boolean; answer: string; explanation: string }[] };

export default function TestRunner({ testId, module, minutes, passage, audioUrl, questions }: { testId: string; module: string; minutes: number; passage: string; audioUrl: string; questions: Q[] }) {
  const [started, setStarted] = useState(false); const [left, setLeft] = useState(minutes * 60);
  const [i, setI] = useState(0); const [answers, setAnswers] = useState<Record<string, string>>({}); const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const sent = useRef(false);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function submit() {
    if (sent.current) return; sent.current = true; setBusy(true); setErr("");
    const res = await fetch(`/api/tests/${testId}/submit`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(module === "writing" ? { text } : { answers }) });
    const j = await res.json().catch(() => ({}));
    if (res.ok) setResult(j); else { setErr(j.error || "Could not submit."); sent.current = false; }
    setBusy(false);
  }
  useEffect(() => {
    if (!started || result) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000); return () => clearInterval(t);
  }, [started, result]);
  useEffect(() => { if (started && left <= 0 && !result) submit(); }, [left]); // eslint-disable-line

  const mm = String(Math.floor(Math.max(left, 0) / 60)).padStart(2, "0"), ss = String(Math.max(left, 0) % 60).padStart(2, "0");
  if (!started) return (<div className="rounded-xl border border-slate-200 bg-white p-6"><p>This is a practice test, not an official IELTS examination. You have {minutes} minutes. The test submits automatically when time runs out.</p><button className="btn-primary mt-4" onClick={() => setStarted(true)}>Start test</button></div>);

  if (result) return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      {result.module === "writing" ? <p role="status">Submitted. Your mentor will review your writing and leave feedback on your dashboard.</p> : <>
        <p className="text-3xl font-semibold">{result.correct} / {result.total}</p>
        <p className="mt-1 text-slate-700">Estimated practice band: {result.band}. This is indicative only and not an official IELTS score.</p>
        <ol className="mt-6 space-y-3 text-sm">{questions.map((q, k) => { const r = result.review?.find((x) => x.id === q.id); return (
          <li key={q.id} className={`rounded-lg border p-3 ${r?.correct ? "border-green-300 bg-green-50" : "border-red-300 bg-red-50"}`}><p className="font-medium">{k + 1}. {q.prompt}</p><p>Your answer: {answers[q.id] || "(blank)"}{!r?.correct && <> · Correct: {r?.answer}</>}</p>{r?.explanation && <p className="text-slate-600">{r.explanation}</p>}</li>); })}</ol></>}
    </div>);

  const q = questions[i];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-lg bg-navy px-4 py-2 text-white"><span className="text-sm">{module}</span><span role="timer" aria-live="off" className="font-mono text-lg">{mm}:{ss}</span></div>
        {module === "listening" && audioUrl && <audio controls src={audioUrl} className="w-full" />}
        {passage && <div className="max-h-[60vh] overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-5 text-sm leading-relaxed">{passage}</div>}
      </div>
      <div>
        {module === "writing" ? (<div><label className="label" htmlFor="essay">Your response</label><textarea id="essay" rows={16} value={text} onChange={(e) => setText(e.target.value)} className="field" /><p className="mt-2 text-sm text-muted">{words} words</p></div>) : q && (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-muted">Question {i + 1} of {questions.length}</p><p className="mt-2 font-medium">{q.prompt}</p>
            {q.type === "fill" ? <input aria-label="Your answer" className="field mt-4" value={answers[q.id] || ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} /> :
              <div className="mt-4 grid gap-2">{q.options.map((o) => <label key={o} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm ${answers[q.id] === o ? "border-royal bg-blue-50" : "border-slate-200"}`}><input type="radio" name={q.id} checked={answers[q.id] === o} onChange={() => setAnswers({ ...answers, [q.id]: o })} />{o}</label>)}</div>}
            <div className="mt-5 flex gap-3"><button className="btn-ghost !py-2" disabled={i === 0} onClick={() => setI(i - 1)}>Previous</button><button className="btn-ghost !py-2" disabled={i === questions.length - 1} onClick={() => setI(i + 1)}>Next</button></div>
            <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Question navigation">{questions.map((x, k) => <button key={x.id} aria-label={`Question ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`h-8 w-8 rounded text-xs ${k === i ? "bg-navy text-white" : answers[x.id] ? "bg-blue-100" : "bg-slate-100"}`}>{k + 1}</button>)}</div>
          </div>)}
        <button className="btn-primary mt-5" onClick={submit} disabled={busy}>{busy ? "Submitting…" : "Submit test"}</button>
        {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}
      </div>
    </div>);
}
