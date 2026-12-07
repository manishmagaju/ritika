import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Test } from "@/models";
import { requireRole, STAFF } from "@/lib/auth";
import { plain } from "@/lib/utils";
export default async function Page() {
  await requireRole(STAFF); await connectDB(); const tests = plain(await Test.find().sort({ createdAt: -1 }).lean()) as any[];
  return (<><div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">IELTS practice tests</h1><Link href="/admin/tests/new" className="btn-primary !py-2">New test</Link></div>
    {tests.length === 0 ? <p className="text-slate-600">No tests yet.</p> : <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{tests.map((t) => <li key={t._id} className="p-4"><Link className="font-medium hover:text-royal" href={`/admin/tests/${t._id}`}>{t.title}</Link><p className="text-sm text-muted">{t.module} · {t.durationMinutes} min · {t.published ? "published" : "draft"}</p></li>)}</ul>}</>);
}
