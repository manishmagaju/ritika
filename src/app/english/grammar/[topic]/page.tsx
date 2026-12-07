import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import GrammarQuiz from "@/components/GrammarQuiz";
import { GRAMMAR } from "@/lib/grammar";

export function generateStaticParams() { return Object.keys(GRAMMAR).map((topic) => ({ topic })); }
export default function Topic({ params }: { params: { topic: string } }) {
  const g = GRAMMAR[params.topic]; if (!g) notFound();
  return (<><PageHeader title={g.title} intro={g.intro} /><div className="wrap max-w-2xl py-12"><GrammarQuiz topic={g.title} questions={g.questions} /></div></>);
}
