import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Progress, Notification, TestResult, Submission } from "@/models";
import { fmtDate, plain } from "@/lib/utils";
import LogoutButton from "@/components/LogoutButton";
export const metadata = { title: "Student dashboard", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Learn() {
  const s = await requireRole(["student", "mentor", "admin", "super_admin"]);
  await connectDB();
  const [prog, notes, results, subs] = plain(await Promise.all([Progress.find({ student: s.uid }).sort({ createdAt: -1 }).limit(20).lean(), Notification.find({ user: s.uid, read: false }).limit(5).lean(), TestResult.find({ student: s.uid }).sort({ createdAt: -1 }).limit(10).populate({ path: "attempt", populate: { path: "test", select: "title module" } }).lean(), Submission.find({ student: s.uid }).sort({ createdAt: -1 }).limit(10).populate("test", "title").lean()])) as any[];
  return (
    <div className="wrap py-12">
      <div className="flex items-center justify-between"><h1 className="text-3xl font-semibold">Welcome, {s.name.split(" ")[0]}</h1><LogoutButton /></div>
      <h2 className="mb-4 mt-10 text-xl font-semibold">Quiz history</h2>
      {prog.length ? <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{prog.map((p: any) => <li key={p._id} className="flex justify-between p-4 text-sm"><span>{p.topic}</span><span>{p.score}/{p.total} · {fmtDate(p.createdAt)}</span></li>)}</ul> : <p className="text-slate-600">No results yet. <Link className="text-royal" href="/english/grammar">Try a grammar quiz</Link>.</p>}
      <h2 className="mb-4 mt-10 text-xl font-semibold">IELTS practice results</h2>
      {results.length ? <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{results.map((r: any) => <li key={r._id} className="flex justify-between p-4 text-sm"><span>{r.attempt?.test?.title || "Practice test"}</span><span>{r.correct}/{r.total} · est. band {r.estimatedBand} · {fmtDate(r.createdAt)}</span></li>)}</ul> : <p className="text-slate-600">No practice tests taken yet. <Link className="text-royal" href="/ielts/tests">Browse tests</Link>.</p>}
      {subs.length > 0 && <><h2 className="mb-4 mt-10 text-xl font-semibold">Writing submissions</h2><ul className="space-y-3">{subs.map((x: any) => <li key={x._id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm"><p className="font-medium">{x.test?.title || "Writing"} · {x.status}</p>{x.feedback ? <p className="mt-2 whitespace-pre-wrap text-slate-700"><strong>Mentor feedback (not an official IELTS assessment):</strong> {x.feedback}</p> : <p className="mt-1 text-muted">Waiting for mentor feedback.</p>}</li>)}</ul></>}
      {notes.length > 0 && <><h2 className="mb-4 mt-10 text-xl font-semibold">Notifications</h2><ul className="space-y-2">{notes.map((n: any) => <li key={n._id} className="rounded-lg bg-white p-4 text-sm">{n.title}</li>)}</ul></>}
    </div>
  );
}
