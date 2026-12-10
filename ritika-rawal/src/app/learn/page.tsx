import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Progress, Notification } from "@/models";
import { fmtDate, plain } from "@/lib/utils";
import LogoutButton from "@/components/LogoutButton";
export const metadata = { title: "Student dashboard", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Learn() {
  const s = await requireRole(["student", "mentor", "admin", "super_admin"]);
  await connectDB();
  const [prog, notes] = plain(await Promise.all([Progress.find({ student: s.uid }).sort({ createdAt: -1 }).limit(20).lean(), Notification.find({ user: s.uid, read: false }).limit(5).lean()])) as any[];
  return (
    <div className="wrap py-12">
      <div className="flex items-center justify-between"><h1 className="text-3xl font-semibold">Welcome, {s.name.split(" ")[0]}</h1><LogoutButton /></div>
      <h2 className="mb-4 mt-10 text-xl font-semibold">Quiz history</h2>
      {prog.length ? <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{prog.map((p: any) => <li key={p._id} className="flex justify-between p-4 text-sm"><span>{p.topic}</span><span>{p.score}/{p.total} · {fmtDate(p.createdAt)}</span></li>)}</ul> : <p className="text-slate-600">No results yet. <Link className="text-royal" href="/english/grammar">Try a grammar quiz</Link>.</p>}
      {notes.length > 0 && <><h2 className="mb-4 mt-10 text-xl font-semibold">Notifications</h2><ul className="space-y-2">{notes.map((n: any) => <li key={n._id} className="rounded-lg bg-white p-4 text-sm">{n.title}</li>)}</ul></>}
    </div>
  );
}
