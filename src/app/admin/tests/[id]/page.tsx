import { connectDB } from "@/lib/db";
import { Test, Question } from "@/models";
import { requireRole, STAFF, ADMINS } from "@/lib/auth";
import { plain } from "@/lib/utils";
import { saveTest, deleteTest } from "../../actions";
const EX = "mcq | What is the main idea of paragraph 2? | Cost;Safety;Speed | Safety | The paragraph discusses safety rules.\ntfng | The writer agrees with the plan. | | Not Given | No opinion is stated.\nfill | The meeting is on ____ (day). | | Tuesday | Stated in the first line.";
export default async function Page({ params, searchParams }: { params: { id: string }; searchParams: { saved?: string; error?: string } }) {
  const s = await requireRole(STAFF); let t: any = { module: "reading", durationMinutes: 30 }; let qtext = EX;
  if (params.id !== "new") { await connectDB(); t = plain(await Test.findById(params.id).lean()); if (!t) return <p>Test not found.</p>;
    const qs = plain(await Question.find({ test: params.id }).sort({ _id: 1 }).lean()) as any[];
    qtext = qs.map((q) => `${q.type} | ${q.prompt} | ${q.type === "tfng" ? "" : (q.options || []).join(";")} | ${q.answer} | ${q.explanation || ""}`).join("\n"); }
  return (<><h1 className="mb-6 text-2xl font-semibold">{params.id === "new" ? "New test" : "Edit test"}</h1>
    {searchParams.saved && <p role="status" className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">Saved.</p>}
    {searchParams.error && <p role="alert" className="mb-4 text-sm text-red-600">Add a title, and at least one correctly formatted question for Listening and Reading tests.</p>}
    <form action={saveTest} className="max-w-3xl space-y-4"><input type="hidden" name="id" value={params.id} />
      <div><label className="label" htmlFor="title">Title</label><input id="title" name="title" required defaultValue={t.title} className="field" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="module">Module</label><select id="module" name="module" defaultValue={t.module} className="field"><option value="reading">Reading</option><option value="listening">Listening</option><option value="writing">Writing</option></select></div>
        <div><label className="label" htmlFor="durationMinutes">Time limit (minutes)</label><input id="durationMinutes" name="durationMinutes" type="number" defaultValue={t.durationMinutes} className="field" /></div></div>
      <div><label className="label" htmlFor="audioUrl">Audio URL (Listening; https link to an audio file you have the right to use)</label><input id="audioUrl" name="audioUrl" defaultValue={t.audioUrl} className="field" /></div>
      <div><label className="label" htmlFor="passage">Passage (Reading) or task prompt (Writing)</label><textarea id="passage" name="passage" rows={10} defaultValue={t.passage} className="field" /></div>
      <div><label className="label" htmlFor="questions">Questions (type | prompt | options separated by ; | answer | explanation)</label><textarea id="questions" name="questions" rows={9} defaultValue={qtext} className="field font-mono" />
        <p className="mt-1 text-xs text-muted">Types: mcq, tfng (True/False/Not Given), fill, heading. For fill questions, separate accepted answers with /. Use only original material or material you are licensed to use; do not copy official IELTS papers.</p></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={t.published} /> Published for students</label>
      <button className="btn-primary">Save test</button></form>
    {params.id !== "new" && ADMINS.includes(s.role) && <form action={deleteTest} className="mt-6"><input type="hidden" name="id" value={params.id} /><button className="text-sm text-red-600 hover:underline">Delete this test</button></form>}</>);
}
