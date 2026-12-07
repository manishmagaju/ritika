import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { LearningMaterial, Vocabulary } from "@/models";
import { plain } from "@/lib/utils";
export const revalidate = 60;

const TITLES: Record<string, string> = { grammar: "Grammar Lab", vocabulary: "Vocabulary", "spoken-english": "Spoken English", writing: "Writing practice", reading: "Reading practice", communication: "Communication", resources: "English resources" };

export default async function Sub({ params }: { params: { sub: string } }) {
  const title = TITLES[params.sub]; if (!title) notFound();
  if (params.sub === "grammar") return (<><PageHeader title={title} /><div className="wrap py-12"><p className="mb-4 text-slate-600">Choose a topic:</p><div className="flex flex-wrap gap-3">{["articles", "tenses", "subject-verb-agreement", "prepositions"].map((t) => <Link key={t} className="btn-ghost" href={`/english/grammar/${t}`}>{t.replace(/-/g, " ")}</Link>)}</div></div></>);
  let words: any[] = [], mats: any[] = [];
  if (dbConfigured()) { try { await connectDB(); [words, mats] = plain(await Promise.all([params.sub === "vocabulary" ? Vocabulary.find().limit(50).lean() : [], LearningMaterial.find({ published: true, category: params.sub }).lean()])); } catch {} }
  return (
    <>
      <PageHeader title={title} />
      <div className="wrap py-12">
        {words.length > 0 && <dl className="grid gap-4 md:grid-cols-2">{words.map((w) => <div key={w._id} className="rounded-xl border border-slate-200 bg-white p-5"><dt className="font-semibold">{w.word}</dt><dd className="text-sm text-slate-600">{w.meaning}{w.example && <em className="mt-1 block">“{w.example}”</em>}</dd></div>)}</dl>}
        {mats.length > 0 && <ul className="space-y-3">{mats.map((m) => <li key={m._id}><a className="text-royal hover:underline" href={m.url} target="_blank" rel="noopener noreferrer">{m.title}</a></li>)}</ul>}
        {words.length === 0 && mats.length === 0 && <p className="max-w-xl text-slate-600">Content for this section has not been published yet. Ritika can add lessons and materials from the admin dashboard.</p>}
      </div>
    </>
  );
}
