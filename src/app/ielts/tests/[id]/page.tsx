import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import TestRunner from "@/components/TestRunner";
import { connectDB, dbConfigured } from "@/lib/db";
import { Test, Question } from "@/models";
import { getSession } from "@/lib/auth";
import { plain } from "@/lib/utils";
export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };
export default async function Page({ params }: { params: { id: string } }) {
  if (!dbConfigured()) notFound();
  await connectDB(); const t = plain(await Test.findOne({ _id: params.id, published: true }).lean().catch(() => null)) as any; if (!t) notFound();
  const session = await getSession();
  const qs = (plain(await Question.find({ test: t._id }).sort({ _id: 1 }).lean()) as any[]).map((q) => ({ id: q._id, type: q.type, prompt: q.prompt, options: q.options || [] })); // answers never sent to the browser
  return (<><PageHeader title={t.title} /><div className="wrap py-10">{session ? <TestRunner testId={t._id} module={t.module} minutes={t.durationMinutes} passage={t.passage || ""} audioUrl={t.audioUrl || ""} questions={qs} /> :
    <p>Please <Link className="text-royal" href={`/login?next=/ielts/tests/${t._id}`}>log in</Link> or <Link className="text-royal" href="/register">create a free account</Link> to take this test and save your result.</p>}</div></>);
}
