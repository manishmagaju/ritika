import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { Test } from "@/models";
import { plain } from "@/lib/utils";
export const dynamic = "force-dynamic";
export const metadata = { title: "IELTS practice tests", alternates: { canonical: "/ielts/tests" } };
export default async function Page() {
  let tests: any[] = []; if (dbConfigured()) { try { await connectDB(); tests = plain(await Test.find({ published: true }).sort({ createdAt: -1 }).lean()); } catch {} }
  return (<><PageHeader title="IELTS practice tests" intro="Timed practice for Listening, Reading and Writing. These are practice materials, not official IELTS examinations." />
    <div className="wrap py-12">{tests.length === 0 ? <p className="text-slate-600">No tests are published yet.</p> : <div className="grid gap-5 md:grid-cols-3">{tests.map((t) => <Link key={t._id} href={`/ielts/tests/${t._id}`} className="rounded-xl border border-slate-200 bg-white p-6 hover:border-royal"><p className="text-sm text-muted">{t.module} · {t.durationMinutes} min</p><h2 className="mt-1 text-lg font-semibold">{t.title}</h2></Link>)}</div>}</div></>);
}
