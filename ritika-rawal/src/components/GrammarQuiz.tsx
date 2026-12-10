"use client";
import { useState } from "react";
export type Q = { q: string; options: string[]; answer: number; why: string };

export default function GrammarQuiz({ topic, questions }: { topic: string; questions: Q[] }) {
  const [i, setI] = useState(0); const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0); const [done, setDone] = useState(false); const [saved, setSaved] = useState<string>("");
  const q = questions[i];
  async function next() {
    const nextScore = score + (picked === q.answer ? 1 : 0);
    if (i + 1 < questions.length) { setScore(nextScore); setI(i + 1); setPicked(null); return; }
    setScore(nextScore); setDone(true);
    const res = await fetch("/api/quiz-result", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic, score: nextScore, total: questions.length }) });
    setSaved(res.ok ? "Result saved to your dashboard." : res.status === 401 ? "Log in to save your progress." : "");
  }
  if (done) return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <p className="text-2xl font-semibold">{score} / {questions.length}</p>
      <p className="mt-2 text-slate-600">{saved}</p>
      <button className="btn-ghost mt-4" onClick={() => { setI(0); setPicked(null); setScore(0); setDone(false); setSaved(""); }}>Try again</button>
    </div>
  );
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <p className="text-sm text-muted">Question {i + 1} of {questions.length}</p>
      <p className="mt-2 text-lg font-medium">{q.q}</p>
      <div className="mt-4 grid gap-2">
        {q.options.map((o, k) => {
          const state = picked === null ? "border-slate-200 hover:border-royal" : k === q.answer ? "border-green-600 bg-green-50" : k === picked ? "border-red-500 bg-red-50" : "border-slate-200 opacity-60";
          return <button key={o} disabled={picked !== null} onClick={() => setPicked(k)} className={`rounded-lg border px-4 py-3 text-left text-sm ${state}`}>{o}</button>;
        })}
      </div>
      {picked !== null && (
        <div role="status" className="mt-4 text-sm">
          <p className="font-semibold">{picked === q.answer ? "Correct." : `Not quite. The answer is "${q.options[q.answer]}".`}</p>
          <p className="mt-1 text-slate-600">{q.why}</p>
          <button className="btn-primary mt-4" onClick={next}>{i + 1 < questions.length ? "Next question" : "See result"}</button>
        </div>
      )}
    </div>
  );
}
