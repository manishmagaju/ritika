import Link from "next/link";
import { connectDB } from "@/lib/db";
import { LessonPlan } from "@/models";
import { requireRole, STAFF, ADMINS } from "@/lib/auth";
import { plain } from "@/lib/utils";
import { duplicateLessonPlan } from "../actions";
export default async function Page({ searchParams }: { searchParams: { status?: string } }) {
  const s = await requireRole(STAFF); await connectDB();
  const f: any = ADMINS.includes(s.role) ? {} : { owner: s.uid }; if (searchParams.status) f.status = searchParams.status;
  const plans = plain(await LessonPlan.find(f).sort({ date: -1, updatedAt: -1 }).limit(100).lean()) as any[];
  return (<><div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">Lesson plans</h1><Link href="/admin/lesson-plans/new" className="btn-primary !py-2">New lesson plan</Link></div>
    <div className="mb-5 flex gap-2 text-sm">{[["", "All"], ["draft", "Drafts"], ["ready", "Ready"], ["taught", "Taught"]].map(([v, l]) => <Link key={v} href={v ? `?status=${v}` : "?"} className={`rounded-full border px-3.5 py-1 ${(searchParams.status || "") === v ? "border-navy bg-navy text-white" : "border-slate-300 bg-white"}`}>{l}</Link>)}</div>
    {plans.length === 0 ? <p className="text-slate-600">No lesson plans yet. Create one to plan objectives, timed stages, materials and homework.</p> :
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{plans.map((p) => (<li key={p._id} className="flex items-center justify-between gap-4 p-4"><div><Link className="font-medium hover:text-royal" href={`/admin/lesson-plans/${p._id}`}>{p.title}</Link>
        <p className="text-sm text-muted">{p.level} · {p.path} · {p.durationMinutes} min · {p.status}{p.date ? ` · ${p.date}` : ""}</p></div>
        <div className="flex gap-4 text-sm"><Link className="text-royal hover:underline" href={`/admin/lesson-plans/${p._id}/print`}>Print</Link><form action={duplicateLessonPlan}><input type="hidden" name="id" value={p._id} /><button className="text-royal hover:underline">Duplicate</button></form></div></li>))}</ul>}</>);
}
