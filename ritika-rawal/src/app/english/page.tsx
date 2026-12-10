import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { GRAMMAR } from "@/lib/grammar";
export const metadata: Metadata = { title: "English Learning", description: "Free English grammar practice, with vocabulary, spoken English, writing and reading resources.", alternates: { canonical: "/english" } };

const SUB = [["grammar", "Grammar Lab", "Short lessons with instant feedback."], ["vocabulary", "Vocabulary", "Words, meanings and examples."], ["spoken-english", "Spoken English", "Everyday expressions and conversation."], ["writing", "Writing", "Paragraphs, essays and letters."], ["reading", "Reading", "Passages and comprehension."], ["communication", "Communication", "Interviews and public speaking."]];
export default function English() {
  return (
    <>
      <PageHeader title="English learning" intro="Practise one skill at a time. Grammar quizzes are live now; the other areas are being built and will appear here as they are published." />
      <div className="wrap py-12">
        <div className="grid gap-5 md:grid-cols-3">{SUB.map(([h, t, d]) => (
          <Link key={h} href={`/english/${h}`} className="rounded-xl border border-slate-200 bg-white p-6 hover:border-royal"><h2 className="text-lg font-semibold">{t}</h2><p className="mt-2 text-sm text-slate-600">{d}</p></Link>
        ))}</div>
        <h2 className="mb-5 mt-14 text-2xl font-semibold">Start with a grammar topic</h2>
        <div className="flex flex-wrap gap-3">{Object.entries(GRAMMAR).map(([k, g]) => <Link key={k} href={`/english/grammar/${k}`} className="btn-ghost">{g.title}</Link>)}</div>
      </div>
    </>
  );
}
