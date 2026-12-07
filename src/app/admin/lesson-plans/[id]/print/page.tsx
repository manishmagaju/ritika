import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { LessonPlan } from "@/models";
import { requireRole, STAFF, ADMINS } from "@/lib/auth";
import { plain } from "@/lib/utils";
import PrintButton from "@/components/PrintButton";

export default async function Page({ params }: { params: { id: string } }) {
  const s = await requireRole(STAFF); await connectDB();
  const f: any = { _id: params.id }; if (!ADMINS.includes(s.role)) f.owner = s.uid;
  const p = plain(await LessonPlan.findOne(f).lean()) as any; if (!p) notFound();
  const Sec = ({ t, children }: { t: string; children: React.ReactNode }) => <section className="mt-6"><h2 className="mb-2 text-lg font-semibold">{t}</h2>{children}</section>;
  const List = ({ items }: { items: string[] }) => <ul className="list-disc pl-6">{items.map((i, k) => <li key={k}>{i}</li>)}</ul>;
  return (
    <div className="max-w-3xl">
      <div className="mb-4 flex justify-end print:hidden"><PrintButton /></div>
      <h1 className="text-2xl font-semibold">{p.title}</h1>
      <p className="mt-1 text-sm text-slate-600">{p.level} · {p.path} · {p.durationMinutes} minutes{p.date ? ` · ${p.date}` : ""}{p.topic ? ` · ${p.topic}` : ""}{p.skillFocus ? ` · ${p.skillFocus}` : ""}</p>
      {p.objectives?.length > 0 && <Sec t="Objectives"><List items={p.objectives} /></Sec>}
      {p.materials?.length > 0 && <Sec t="Materials"><List items={p.materials} /></Sec>}
      {p.stages?.length > 0 && <Sec t="Stages"><table className="w-full border-collapse text-sm"><thead><tr className="border-b text-left"><th className="py-2 pr-3">Stage</th><th className="py-2 pr-3">Min</th><th className="py-2">Activity</th></tr></thead><tbody>{p.stages.map((x: any, i: number) => <tr key={i} className="border-b align-top"><td className="py-2 pr-3 font-medium">{x.name}</td><td className="py-2 pr-3">{x.minutes}</td><td className="py-2">{x.activity}</td></tr>)}</tbody></table></Sec>}
      {p.assessment && <Sec t="Checking learning"><p>{p.assessment}</p></Sec>}
      {p.homework && <Sec t="Homework"><p>{p.homework}</p></Sec>}
      {p.reflection && <Sec t="Reflection"><p>{p.reflection}</p></Sec>}
    </div>
  );
}
