import Link from "next/link";
import { connectDB } from "@/lib/db";
import { LessonPlan } from "@/models";
import { requireRole, STAFF, ADMINS } from "@/lib/auth";
import { plain } from "@/lib/utils";
import { saveLessonPlan, deleteLessonPlan } from "../../actions";

const TEMPLATE = "Warm-up | 10 | Short activity to activate prior knowledge\nPresentation | 15 | Introduce the target language with examples\nControlled practice | 15 | Guided exercises with immediate feedback\nFreer practice | 15 | Pair or group task using the new language\nWrap-up | 5 | Review objectives and check understanding";
const F = ({ n, l, v, rows, hint, type }: { n: string; l: string; v?: any; rows?: number; hint?: string; type?: string }) => (<div><label className="label" htmlFor={n}>{l}</label>{rows ? <textarea id={n} name={n} rows={rows} defaultValue={v} className="field" /> : <input id={n} name={n} type={type} defaultValue={v} className="field" />}{hint && <p className="mt-1 text-xs text-muted">{hint}</p>}</div>);

export default async function Page({ params, searchParams }: { params: { id: string }; searchParams: { saved?: string; error?: string } }) {
  const s = await requireRole(STAFF); let p: any = { durationMinutes: 60, level: "intermediate", path: "general", status: "draft" };
  if (params.id !== "new") { await connectDB(); const f: any = { _id: params.id }; if (!ADMINS.includes(s.role)) f.owner = s.uid; p = plain(await LessonPlan.findOne(f).lean()); if (!p) return <p>Lesson plan not found.</p>; }
  const stages = (p.stages || []).map((x: any) => `${x.name} | ${x.minutes} | ${x.activity}`).join("\n") || (params.id === "new" ? TEMPLATE : "");
  const used = (p.stages || []).reduce((a: number, x: any) => a + (x.minutes || 0), 0);
  return (<><div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">{params.id === "new" ? "New lesson plan" : "Edit lesson plan"}</h1>{params.id !== "new" && <Link className="btn-ghost !py-2" href={`/admin/lesson-plans/${params.id}/print`}>Print view</Link>}</div>
    {searchParams.saved && <p role="status" className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">Saved.{used !== p.durationMinutes && used > 0 ? ` Note: stages add up to ${used} minutes but the lesson is ${p.durationMinutes}.` : ""}</p>}
    {searchParams.error && <p role="alert" className="mb-4 text-sm text-red-600">Add a title.</p>}
    <form action={saveLessonPlan} className="max-w-3xl space-y-4"><input type="hidden" name="id" value={params.id} />
      <F n="title" l="Lesson title" v={p.title} />
      <div className="grid gap-4 sm:grid-cols-4"><div><label className="label" htmlFor="path">Path</label><select id="path" name="path" defaultValue={p.path} className="field"><option value="general">General English</option><option value="spoken">Spoken English</option><option value="grammar">Grammar</option><option value="ielts">IELTS</option></select></div>
        <div><label className="label" htmlFor="level">Level</label><select id="level" name="level" defaultValue={p.level} className="field"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></div>
        <F n="durationMinutes" l="Minutes" v={p.durationMinutes} type="number" /><F n="date" l="Date" v={p.date} type="date" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><F n="topic" l="Topic / target language" v={p.topic} /><F n="skillFocus" l="Skill focus" v={p.skillFocus} /></div>
      <F n="objectives" l="Objectives (one per line)" v={(p.objectives || []).join("\n")} rows={3} hint="Write them as what students will be able to do by the end." />
      <F n="materials" l="Materials (one per line)" v={(p.materials || []).join("\n")} rows={3} />
      <F n="stages" l="Stages (Name | minutes | activity, one per line)" v={stages} rows={7} />
      <F n="assessment" l="How you will check learning" v={p.assessment} rows={3} /><F n="homework" l="Homework" v={p.homework} rows={2} /><F n="reflection" l="Reflection after teaching" v={p.reflection} rows={3} hint="What worked, what to change next time." />
      <div><label className="label" htmlFor="status">Status</label><select id="status" name="status" defaultValue={p.status} className="field max-w-xs"><option value="draft">Draft</option><option value="ready">Ready to teach</option><option value="taught">Taught</option></select></div>
      <button className="btn-primary">Save lesson plan</button></form>
    {params.id !== "new" && <form action={deleteLessonPlan} className="mt-6"><input type="hidden" name="id" value={params.id} /><button className="text-sm text-red-600 hover:underline">Delete this plan</button></form>}</>);
}
